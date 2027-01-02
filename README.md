# 投資基礎學堂 · Investment Basics

非官方的雙語（繁體中文／English）互動學習網站，包括三個課程：

- **Investment Foundations**：按 CFA Institute Investment Foundations® 證書公開的課程大綱編排，5 個課程、23 個單元、118 課。
- **CFA Level I**：按 CFA® Program Level I 2027 年課程大綱（適用於 2027 年 2 月起的考試）編排，10 個科目、102 個 learning modules、311 課，已全部完成。
- **CFA Level II**：按 CFA® Program Level II 2027 年課程大綱編排，10 個科目、51 個 learning modules；10 個科目全部完成。模擬考以個案題組出題。
- **CFA Level III**：按 2027 年課程大綱編排，5 個核心科目 28 個 learning modules，另加三條專修路徑（投資組合管理、私人市場、私人財富）共 22 個；全部完成。每個 LM 有書寫題練習和參考答案，模擬考以個案題組出題。
- **CSC 加拿大證券課程**：按 CSI 舊版 Canadian Securities Course® 的公開大綱編排，8 個部分、27 章、94 課，全部完成。CSI 在 2026 年 11 月以新版 Canadian Securities Certificate 取代舊版；CSC 分頁有新版 CSC1 各課的對照表。

所有講解、例子、互動練習和測驗題目都是原創內容，並非 CFA Institute 或 CSI 的教材，與兩者都沒有任何關係。CFA® 和 Chartered Financial Analyst® 是 CFA Institute 擁有的商標；CSC® 和 Canadian Securities Course 是 Canadian Securities Institute 的商標。

An unofficial bilingual (Traditional Chinese / English) interactive study site covering the CFA Institute Investment Foundations® Certificate syllabus, the CFA® Program Level I 2027 curriculum outline and the outline of the legacy Canadian Securities Course (CSC®). All content is original and unaffiliated with CFA Institute or the Canadian Securities Institute.

網上版本 · Live site：https://lawlietstudio.github.io/investment-foundations/

## 打開方法 · How to open

- 直接雙擊 `index.html`，用 Chrome、Edge 或 Firefox 打開即可，不需要安裝任何東西。
- 或者在這個資料夾執行一個本地伺服器，例如 `npx serve .`，或用 VS Code 的 Live Server。
- 字型由 Google Fonts 載入；離線時會自動改用電腦內的字型（Windows 上是 Microsoft JhengHei）。

Double-click `index.html`, or serve the folder (`npx serve .`). No build step.

## 部署與自動測試 · Deployment and CI

`.github/workflows/pages.yml` 在每次 push 和 pull request 時執行：

1. `node tests/validate.mjs`：檢查所有 JavaScript 語法、課程大綱、每個內容檔案、測驗和模擬考題目的格式、文字中的 HTML，以及正確選項是否明顯比其他選項長；並用 `tests/calc.mjs` 重新計算「逐步計」中的每一行算式。
2. `python tests/smoke.py`：用 Chromium 打開每一頁，確認沒有程式錯誤、所有單元測驗都可以作答、詞彙表完整、模擬考可以完成，以及 390 px 手機闊度下三種語言都沒有左右爆版。

`main` 分支的測試通過後，`build` job 把網站檔案打包上載，`deploy` job 再部署到 GitHub Pages（repo 的 Settings → Pages → Source 要選 GitHub Actions）。

本地執行同樣的測試：

```
node tests/validate.mjs
pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

## 進度 · Status

| 課程 | 單元 | 課數 | 狀態 |
|---|---|---|---|
| Course 1 投資行業概覽與結構 | 6 | 24 | 已完成 |
| Course 2 市場的類型與運作 | 4 | 17 | 已完成 |
| Course 3 投資工具 | 5 | 31 | 已完成 |
| Course 4 投資分析的輸入與工具 | 4 | 25 | 已完成 |
| Course 5 滿足客戶需要 | 4 | 21 | 已完成 |

| CFA Level I 科目（2027） | LM | 考試比重 | 狀態 |
|---|---|---|---|
| QM 數量方法 Quantitative Methods | 11 | 11–14% | 已完成（43 課，已加入由零開始的逐步講解） |
| EC 經濟學 Economics | 8 | 6–9% | 已完成（28 課） |
| CF 公司金融 Corporate Finance | 7 | 6–9% | 已完成（22 課） |
| FSA 財務報表分析 Financial Statement Analysis | 12 | 11–14% | 已完成（39 課） |
| EQ 股票投資 Equities | 12 | 11–14% | 已完成（37 課） |
| FI 固定收益 Fixed Income | 19 | 11–14% | 已完成（54 課） |
| DR 衍生工具與風險管理 Derivatives and Risk Management | 10 | 6–9% | 已完成（27 課） |
| AI 另類投資 Alternative Investments | 7 | 6–9% | 已完成（21 課） |
| PC 投資組合建構 Portfolio Construction | 6 | 8–12% | 已完成（18 課） |
| ET 道德與專業準則 Ethical and Professional Standards | 10 | 10–15% | 已完成（22 課） |

| CSC 部分 | 章 | 第一／二試比重 | 狀態 |
|---|---|---|---|
| 第 1 部分 加拿大投資市場 | 1–3 | 第一試 15% | 已完成（10 課） |
| 第 2 部分 經濟 | 4–5 | 第一試 13% | 已完成（7 課） |
| 第 3 部分 投資產品 | 6–10 | 第一試 56% | 已完成（20 課） |
| 第 4 部分 公司 | 11–12 | 第一試 16% | 已完成（7 課） |
| 第 5 部分 投資分析 | 13–14 | 第二試 18% | 已完成（8 課） |
| 第 6 部分 投資組合分析 | 15–16 | 第二試 18% | 已完成（7 課） |
| 第 7 部分 受管理產品和結構性產品分析 | 17–23 | 第二試 40% | 已完成（22 課） |
| 第 8 部分 與客戶合作 | 24–27 | 第二試 24% | 已完成（13 課） |

## 檔案結構 · Structure

```
index.html            頁面外殼（頂部、課程分頁、目錄、主內容）
manifest.webmanifest  讓網站可以安裝成 app（圖示、名稱、顏色）
assets/logo.svg       網站標誌；icon-*.png 是由它輸出的 app 圖示
assets/style.css      所有樣式；淺色和深色主題跟隨系統設定
assets/app.js         路由、雙語切換、進度、測驗、詞彙表
assets/widgets.js     互動元件：map、sort、steps、tabs，以及各課程的計算器（見下表）
assets/widgets-qm.js  CFA Level I 數量方法的計算器（要求回報、平均數、遠期利率、二項式期權、迴歸、假設檢驗、有效前緣、蒙地卡羅等）
assets/widgets-ec.js  CFA Level I 經濟學的計算器（成本曲線、定價博弈、HHI、財政乘數、關稅、經濟周期、遠期點數、實質匯率）
assets/widgets-cf.js  CFA Level I 公司金融的計算器（雙重徵稅、索償權、累積投票、現金轉換週期、貿易信貸、ROIC、實物期權、WACC、MM 理論、客戶終身價值）
assets/widgets-fsa.js CFA Level I 財務報表分析的計算器（收入分配、攤薄每股盈利、直接法和間接法現金流、自由現金流、存貨成本方法、折舊、減值、租賃、應付債券、遞延稅項、比率、杜邦分析、預測模型）
assets/widgets-eq.js  CFA Level I 股票投資的計算器（自由流通量和成交量、回購、總回報、兩階段股息折現、倍數估值、DCF 估值、多因子模型）
assets/widgets-fi.js  CFA Level I 固定收益的計算器（應計利息、矩陣定價、最差孳息率、複利換算、G 和 I 息差、回購、浮息票據、貨幣市場孳息率、即期／平價／遠期曲線、存續期和凸性、持有期回報、組合存續期、有效存續期、預期損失、信用分層、提早還款、信貸比率）
assets/widgets-dr.js  CFA Level I 衍生工具的計算器（持有成本和套利、遠期合約價值、FRA、利率掉期、期權價值的影響因素、認沽認購平價）
assets/widgets-ai.js  CFA Level I 另類投資的計算器（全基金分配次序、商品期貨回報拆解、估值平滑）
assets/widgets-pc.js  CFA Level I 投資組合建構的計算器（有效前緣與最佳組合、資本市場線、貝他與 CAPM）
assets/widgets-l2.js  CFA Level II 的計算器（多元迴歸配適、邏輯迴歸、AR(1)、混淆矩陣等）；共用 `IF.tool` 小工具
assets/widgets-l3.js  CFA Level III 的書寫題練習（`essay`：作答、看參考答案、自評）和計算器
assets/widgets-csc.js CSC 的計算器（勞動力調查比率、CPI 通脹、加元匯率對進出口商的影響、加拿大銀行操作範圍和浮息按揭、國庫券價格、應計利息、兩隻債券的利率衝擊、孳息曲線形狀、利率重設優先股、加拿大保證金戶口、供股的認股權價值、包銷和代理發行的比較、移動平均線交叉、流動性和風險比率、營運表現和價值比率、三個情境的預期回報、組合偏離和重新平衡、互惠基金 NAVPS、調整成本基礎、ETF 溢價和交易成本、槓桿 ETF 的每日重設、好淡倉持倉、最大跌幅、封閉式基金折讓、獨立基金保證、指數掛鈎票據、投資收入的聯邦稅、RRSP 和 TFSA 比較、收費制和佣金制戶口比較、VWAP）
assets/videos.js      影片播放清單（`#/videos`）：連續播放、記住上次位置和看過的影片；新增影片時，封面另存一張 240 px 闊的縮圖到 `videos/l1/thumb/`（Level II、III 用 `videos/l2/`、`videos/l3/`）
assets/exam.js        模擬考：抽題、計時、作答、成績分析和紀錄
content/courses.js    Investment Foundations：5 個課程、23 個單元的大綱
content/c1/m1.js …    每個單元一個檔案（講解、測驗、詞彙）
content/exam/c1.js …  模擬考專用題庫，每個課程一個檔案（每單元 5 題）
content/exam/l1-qm.js … CFA Level I 模擬考專用題庫，每個科目一個檔案（每個 LM 3 題，共 306 題）
content/exam/l2-qm.js … CFA Level II 模擬考個案題組，每個科目一個檔案（每個 LM 一個個案、4 題），用 `IF.addCase`
content/exam/csc-1.js … CSC 模擬考專用題庫，四個檔案（csc-1 至 csc-4），每章 6 至 8 題，共 166 題
content/l1/topics.js  CFA Level I：10 個科目、102 個 learning modules 的大綱和考試比重
content/l1/qm/m1.js … CFA Level I 每個 learning module 一個檔案，格式和上面相同
content/l2/topics.js  CFA Level II：10 個科目、51 個 learning modules 的大綱；寫好的 LM 在 `WRITTEN` 登記課數
content/l3/topics.js  CFA Level III：5 個核心科目和 3 條專修路徑（`path: true`）的大綱，做法和 Level II 相同
content/csc/sections.js CSC：8 個部分、27 章的大綱，以及 CSI 公佈的第一、二試比重
content/csc/ch1.js …  CSC 每一章一個檔案；選項有四個（A–D），與 CSC 考試相同
extras/trs.html       延伸專題：TRS 由淺入深
tests/                validate.mjs（內容檢查）和 smoke.py（瀏覽器測試）
.github/workflows/    GitHub Actions：測試和部署
```

CFA Level I 的科目在大綱裏是 `prog: 'l1'` 的「課程」，所以路由、進度和模擬考都共用同一套程式。網址例子：`#/qm`（科目）、`#/qm/m4`（LM 4）、`#/qm/m4/l2`（課）。CSC 的部分是 `prog: 'csc'`，章節用全課程的章號：`#/cs3/m6` 是第 6 章。

頂部的分頁按課程分開（Investment Foundations、CFA、CSC），目錄只列出目前的課程；每個課程的內容檔案在第一次用到時才載入。課程頁：`#/if`、`#/l1`、`#/csc`（`#/cfa` 會去上次看的級別）。

網址用 hash 路由：`#/c1`（課程）、`#/c1/m2`（單元）、`#/c1/m2/l3`（課）、`#/c1/m2/quiz`（測驗）、`#/exam`（模擬考）、`#/exam/run`（作答中）、`#/exam/r/<id>`（成績）、`#/glossary`、`#/about`。

進度和語言設定儲存在瀏覽器的 localStorage（key：`if-study-v1`），只在這部電腦的這個瀏覽器有效。模擬考用另外兩個 key：`if-exam-cur-v1`（作答中的一份）和 `if-exam-v1`（最近 20 份成績、設定，以及每題做過的次數）。

## 內容格式 · Content format

每個單元檔案呼叫一次 `IF.addModule({...})`。所有文字都是 `[中文, English]` 一對：

```js
IF.addModule({
  id: 'c2m1',                       // 要和 content/courses.js 的 id 一致
  intro: [`中文簡介`, `English intro`],
  lessons: [
    {
      id: 'l1',
      title: [`課題`, `Lesson title`],
      blocks: [
        ['p', `段落`, `Paragraph`],
        ['h3', `小標題`, `Subheading`],
        ['ul', [`項目一`, `項目二`], [`Item one`, `Item two`]],   // 'ol' 為編號列表
        ['key', `重點`, `Key point`],
        ['warn', `常見誤解`, `Common mistake`],
        ['ca', `加拿大情況`, `In Canada`],
        ['dev', `開發者角度`, `Developer's angle`],
        ['ex', `例子標題`, `Example title`, `例子內容`, `Example body`],
        ['f', `公式（可以是 [中, 英]）`, `說明`, `Explanation`],
        ['tbl', { head: [[`欄`, `Col`]], rows: [[[`格`, `Cell`]]] }],
        ['w', 'sort', { /* 元件參數，見 assets/widgets.js */ }]
      ]
    }
  ],
  quiz: [
    // [問題, Question, [[選項, Option], ...], 正確答案的索引, 解釋, Explanation]
    [`問題`, `Question`, [[`甲`, `A`], [`乙`, `B`], [`丙`, `C`]], 1, `解釋`, `Explanation`]
  ],
  terms: [
    // [中文詞彙, English term, 中文解釋, English definition]
    [`流動性`, `Liquidity`, `以合理價格快速變現的能力。`, `The ability to turn an asset into cash quickly at a fair price.`]
  ]
});
```

文字用反引號（`` ` ``）包住，這樣中英文的引號和撇號都不會出錯。內容可以包含簡單的 HTML，例如 `<b>`、`<sup>`；`&` 要寫成 `&amp;`。

### 互動元件 · Widgets

| 名稱 | 用途 | 首次使用 |
|---|---|---|
| `map` | 可點選的流程或結構圖 | c1m1 |
| `sort` | 分類練習 | c1m3 |
| `steps` | 分步情境題 | c1m6 |
| `tabs` | 分頁比較 | c1m4 |
| `book` | 訂單簿：市價盤／限價盤怎樣成交 | c2m2 |
| `lev` | 好倉／淡倉的保證金和槓桿 | c2m2 |
| `tcost` | 交易成本拆解 | c2m2 |
| `amm` | 自動做市商（x × y = k） | c2m2 |
| `index` | 價格加權、市值加權、等權重指數 | c2m3 |
| `hfee` | 對沖基金和基金中的基金的收費 | c2m4 |
| `tvm` | 複利與單利、實際年利率、翻倍時間 | c3m1 |
| `npv` | 淨現值、內部回報率和淨現值曲線 | c3m1 |
| `loan` | 按揭供款（加拿大每半年複利／每月複利） | c3m1 |
| `stats` | 平均數、中位數、標準差等描述統計 | c3m1 |
| `normal` | 常態分佈與 68–95–99.7 法則 | c3m1 |
| `corr` | 相關係數與兩項資產組合的風險 | c3m1 |
| `ddm` | 股息折現模型與敏感度表 | c3m2 |
| `bond` | 債券價格、孳息、存續期與凸性 | c3m3 |
| `lines` | 比較曲線形狀（孳息曲線、J 曲線、期貨曲線） | c3m3 |
| `futures` | 期貨的逐日盯市與追收保證金 | c3m4 |
| `option` | 期權到期盈虧 | c3m4 |
| `prop` | 物業的淨營運收入與資本化率估值 | c3m5 |
| `market` | 供求均衡、曲線移動與價格管制 | c4m1 |
| `elast` | 需求的價格彈性與總收入 | c4m1 |
| `breakeven` | 收支平衡與經營槓桿 | c4m1 |
| `gdpexp` | 支出法計算 GDP | c4m2 |
| `gdpreal` | 名義與實質 GDP、平減指數 | c4m2 |
| `infl` | 實質回報與購買力 | c4m2 |
| `compadv` | 絕對優勢與比較優勢 | c4m3 |
| `fxfwd` | 拋補利率平價與遠期匯率 | c4m3 |
| `cross` | 交叉匯率與匯率變動 | c4m3 |
| `bsheet` | 資產負債表與流動性、槓桿比率 | c4m4 |
| `income` | 損益表、利潤率與每股盈利 | c4m4 |
| `dupont` | 杜邦分析 | c4m4 |
| `riskprof` | 承受風險的能力與意願（簡化問卷） | c5m1 |
| `divers` | 分散投資與系統性風險的下限 | c5m2 |
| `alloc` | 資產配置的預期回報與風險 | c5m2 |
| `feedrag` | 收費差異對長期回報的影響 | c5m2 |
| `valrisk` | 參數法風險值與預期尾部損失 | c5m3 |
| `twr` | 時間加權回報與金額加權回報 | c5m4 |
| `riskm` | 標準差、最大跌幅、貝他與追蹤誤差 | c5m4 |
| `ratios` | 夏普、特雷諾、資訊比率與 M² | c5m4 |
| `capm` | 證券市場線與詹森阿爾法 | c5m4 |
| `brinson` | 表現歸因：配置、選擇與互動效應 | c5m4 |

參數格式見 `assets/widgets.js` 每個元件上方的註解，或參考首次使用的單元檔案。

## 模擬考 · Mock exam

- Investment Foundations 題庫 = 各單元測驗的 184 題 + `content/exam/c1.js` 至 `c5.js` 的 115 題模擬考專用題，共 299 題。
- CFA Level I 題庫 = 各 LM 測驗的 816 題 + `content/exam/l1-*.js` 的 306 題模擬考專用題（每個 LM 3 題），共 1,122 題。
- CFA Level II 題庫 = `content/exam/l2-*.js` 的個案題組。`IF.addCase('l2qm1', { title, v: [課文區塊], qs: [4 題] })`；抽題以整組為單位，按科目比重分配，可選 20、44（一節）或 88 題（完整），計時每題 180 秒。
- CFA Level III 題庫 = `content/exam/l3-*.js`，格式和 Level II 相同；預設範圍是核心科目加投資組合管理路徑。書寫題不在模擬考內，在各 LM 最後一課的 `essay` 元件。
- CSC 題庫 = 各章測驗的 220 題 + `content/exam/csc-*.js` 的 166 題模擬考專用題（每章 6 至 8 題，比重高的第 6–8 章較多），共 386 題。
- 題目 id 是 `c3m2.q5`（單元測驗第 6 題）或 `c3m2.x0`（模擬考專用第 1 題）；Level I 例如 `fi7.q2`、`fi7.x0`。
- 專用題庫的格式和單元測驗相同，每個檔案按單元呼叫 `IF.addExam('c3m2', [ ... ])`。
- 先揀課程：Investment Foundations 可選 20、50 或 100 題，計時按每題 84 秒（100 題 = 2 小時 20 分鐘）；CFA Level I 可選 30、90（一節）或 180 題（完整），計時按每題 90 秒（90 題 = 135 分鐘）。
- 抽題用最大餘數法：Investment Foundations 按各單元的課數比例；CFA Level I 先按各科目 2027 年考試比重的中位數把題數分給各科目，再按科目內各 LM 的課數分配。每個單元內先抽做過次數最少的題目；做過次數相同時，模擬考專用題先於測驗題。
- 每份試卷重新排列選項，正確答案平均分佈在 A、B、C（CSC 是 A–D），不會連續三題在同一位置。
- 交卷後顯示得分、各課程和單元的表現、逐題解釋；可以重考同一份題目，或「練習弱項」（答錯的題目加同單元未做過的題目，最多 20 題）。
- CSC：可選 25、50 或 100 題，按「第一試」（第 1–12 章）或「第二試」（第 13–27 章）抽題，每題 72 秒（100 題 = 2 小時），先按 CSI 公佈的主題比重分給各部分和各章；合格分數 60%。
- 70% 只是 Investment Foundations 和 CFA Level I 的參考目標；CFA Institute 沒有公佈合格分數。
- 寫選項時，正確答案不要明顯比其他選項長，否則會變成答題線索。

## 新增一個單元 · Adding a module

1. 參照 `content/c1/m1.js` 的格式，建立 `content/cX/mY.js`。
2. 在 `content/courses.js` 把該單元的 `file` 由 `null` 改成檔案路徑。
3. 重新整理瀏覽器即可。

全部 5 個課程已經完成。日後在 Claude Code 修改或擴充時，可以這樣開始：「按 content/c1/m1.js 的格式和 README 的內容格式，在 Course 3 Module 3 第 2 課加一個加拿大政府債券的例子。」

## 免責聲明 · Disclaimer

教學用途。所有例子和數字都是示例，並非投資、稅務或法律建議。涉及真實事件的例子以公開報道為基礎，細節日後可能有更新。CSC 部分的規則和數字以 2026 年底的公開資料為準。CFA Institute 和 Investment Foundations 是 CFA Institute 的商標；CSC® 是 Canadian Securities Institute 的商標。

For learning only; not investment, tax or legal advice. Rules and figures in the CSC part follow public sources as of late 2026. CFA Institute and Investment Foundations are trademarks of CFA Institute; CSC® is a trademark of the Canadian Securities Institute.
