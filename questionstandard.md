# 《小二數學樂園》題庫編寫標準（`questionstandard.md`）

本文件說明如何在 `questions.js` 中為 **《小二數學樂園》** 新增、修改及驗證符合香港教育局（EDB 2017）小二數學課程的題目。

---

## 1. 基本規則

1. **檔案位置**：所有題目均存放在 [questions.js](questions.js) 內的 `QUESTIONS` 陣列中。
2. **唯一編號 (`id`)**：每題必須有不重複的 `id`（例如 `'p2q1'` 至 `'p2q150'`）。
3. **範疇分類 (`strand` 與 `strandLabel`)**：
   - `'number'` → `'數範疇'`（三位數認識：百位、十位、個位、數數、比較大小；三位數進位加、退位減、加減混合與文字題；基本乘法 2 至 9 口訣與應用題；基本除法均分、包含與簡單有餘數除法）
   - `'measures'` → `'度量範疇'`（長度與距離：米 m 與厘米 cm 換算與直尺量度；香港貨幣：紙幣與硬幣換算、付款與找贖；時間：鐘面每 5 分鐘、小時與分鐘、年曆月日）
   - `'shape'` → `'圖形與空間'`（四邊形認識：正方形、長方形、菱形、平行四邊形、梯形初步；角與直角認識；四個主要方向：東、南、西、北）
   - `'data'` → `'數據處理'`（象形圖：一格代表 1 個單位的讀數、最多最少、相差比較與總數）
4. **納入綜合試卷與列印 (`inComprehensive`)**：
   - `true`：共 **25 題**，出現於「綜合 25 題練習」及「列印 A4 試卷」。
   - `false`：出現於「按課題溫習」模式（全部 150 題）。
5. **語氣與命名規範**：
   - 適合 7–8 歲小二學生，題目清晰親切、溫和鼓勵。
   - 文字題使用通用名字（如小明、小美、志明、妹妹、哥哥、文文），不得出現私人真實姓名。
6. **必須提供解題步驟 (`steps`)**：每題必須有 `steps` 陣列（至少 1 句），用於學生答題即時解析及 A4 家長版答案卷。

---

## 2. 題型格式範例

### A. 選擇題（`type: 'choice'`）
> 注意：`options` 須包含 4 個互不重複的選項，`answer` 必須與其中一項完全相同。

```js
{
  id: 'p2q1',
  strand: 'number',
  strandLabel: '數範疇',
  topic: '三位數位值',
  type: 'choice',
  inComprehensive: true,
  prompt: '看上圖的百位板、十位棒和個位粒，它表示哪一個三位數？',
  options: ['245', '254', '425', '542'],
  answer: '245',
  steps: [
    '圖中有 2 個百（200）、4 個十（40）和 5 個一（5），合起來是 245。'
  ]
}
```

### B. 數字輸入題（`type: 'number'`）
> `answer` 必須為整數（Number），`unit` 為單位字串（如 `'cm'`、`'元'`、`'分鐘'` 或 `''`）。

```js
{
  id: 'p2q17',
  strand: 'number',
  strandLabel: '數範疇',
  topic: '三位數進位加法',
  type: 'number',
  inComprehensive: false,
  prompt: '請輸入答案：186 + 249 = ？',
  answer: 435,
  unit: '',
  steps: [
    '186 + 249 = 435。'
  ]
}
```

---

## 3. SVG 視覺圖表函式（`svg-helpers.js`）

- `drawPlaceValueBlocks(hundreds, tens, ones)` — 三位數位值方塊（百位板、十位棒、個位粒）
- `drawClock(hour, minute)` — 鐘面（精準至每 5 分鐘）
- `drawHKMoney(items)` — 香港紙幣（$100、$50、$20、$10）與硬幣（$10、$5、$2、$1、5毫）
- `drawRuler(cmLength, itemName, color, maxCm)` — 厘米（cm）直尺量度圖
- `drawQuadrilateral(shapeType, showRightAngles)` — 四邊形（`square`、`rectangle`、`rhombus`、`parallelogram`、`trapezium`）
- `drawAngle(angleType)` — 角的認識（`right` 直角、`acute` 比直角小、`obtuse` 比直角大）
- `drawPictogram(title, rows, defaultIcon)` — 象形圖（一格代表 1 個單位）
- `drawCompass(highlightDir, places)` — 四個主要方向指南針與方位地圖（東、南、西、北）
- `drawMultiplicationArray(rows, cols, emoji, caption)` — 乘法點陣圖

---

## 4. 新增後檢查與驗證

```bash
node --check app.js stages-data.js questions.js math-generator.js svg-helpers.js audio-engine.js
node -e "import('./questions.js').then(m => console.log('題目總數:', m.QUESTIONS.length, '綜合卷:', m.QUESTIONS.filter(q => q.inComprehensive).length))"
```
