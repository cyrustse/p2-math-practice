# 🌟 小二數學樂園（Hong Kong EDB P2 Math Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p2-math-practice/

專為香港小學二年級學生（7–8 歲）設計的互動數學學習與溫習網站，緊貼香港教育局（EDB 2017）《數學教育學習領域課程指引》小二課程，結合「5 大互動探險島」、「每日 30 題無限出題與打卡」、「150 題完整題庫與 A4 列印」及「小二自由數學遊樂場」，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大數學探險島（30 關互動挑戰）
1. **🧱 三位數王國**：比 500 大／小分類、百位數字尋寶、三位數由小至大排排坐 ＋ 位值方塊、讀寫數與數字卡組數。
2. **➕ 三位數加減山谷**：加減估算分類、加減混合積木砌算式、心算尋寶 ＋ 三位數進位加、退位減與生活文字題。
3. **✖️ 乘除魔法工廠**：2 與 5 倍數分類、互動乘法點陣工場、乘法算式積木 ＋ 2 至 9 乘法口訣、基本除法與有餘數除法。
4. **🪙 度量時間商店街**：互動香港紙幣與硬幣付款機、米 (m) vs 厘米 (cm) 分類、時刻先後排排坐 ＋ 鐘面每 5 分鐘、直尺量度與找贖。
5. **🧭 圖形方向數據島**：四個直角分類、四邊形 vs 非四邊形分類、東南西北順時針排排坐 ＋ 角的認識、方位地圖與象形圖。

### 📅 每日 30 題無限出題＋打卡
- 內置數學驗證出題引擎（`generateDaily30P2Math()`），每次隨機生成 **30 題**涵蓋數範疇、度量範疇、圖形與空間及數據處理的全新小二題目。
- 完成即自動記錄今日打卡日期（儲存於瀏覽器 `localStorage`，鍵值前綴 `p2_math_*`），累積練習天數。

### 📝 150 題完整題庫與 A4 列印
- 內置 **150 題**香港小二數學題（`p2q1`–`p2q150`），含 **25 題**綜合練習卷及按四大範疇分類溫習與重點小提示。
- 每題附親切易明解題步驟、廣東話（`zh-HK`）語音讀題及格仔直式草稿紙畫板。
- 支援一鍵列印 **A4 純試題卷（學生版）** 或 **連答案及解析卷（家長版）**。

### 🧮 小二自由數學遊樂場 & 遊戲化
- **✖️ 2–9 乘法口訣探索板**：切換 2 至 9 的乘法表，點擊任一條算式即時顯示視覺點陣圖、相對應除法並以廣東話朗讀口訣。
- **🕐 互動時鐘（每 5 分鐘）**：點選鐘點與每 5 分鐘刻度（支援 `−5 分鐘` / `+5 分鐘`），即時觀察時針與分針位置並朗讀時間。
- **✏️ 自由直式與畫圖畫板**：支援觸控筆與滑鼠在格仔紙上練習三位數直式加減、畫四邊形或象形圖，並可一鍵下載 PNG 留念。
- Web Audio 輕快音效（可靜音）、星星與連對 Combo、5 大主題徽章牆、統一錯題重溫本。

## 📁 檔案結構

- `index.html` — 主頁面、內嵌 SVG 圖示、互動遊樂場與 A4 列印區
- `styles.css` — 小二專屬天空藍／薄荷綠／暖黃響應式樣式與 A4 列印排版
- `app.js` — 探險島引擎、每日 30 題、150 題題庫、遊樂場與列印邏輯
- `stages-data.js` — 5 大數學探險島（15 個互動小遊戲 + 15 題圖示選擇題 = 30 關）
- `math-generator.js` — 每日 30 題小二無限出題引擎（`generateDaily30P2Math()`）
- `questions.js` — 150 題完整小二數學題庫與四大範疇重點提示
- `svg-helpers.js` — 動態 SVG 三位數位值方塊、每 5 分鐘時鐘、香港紙幣硬幣、厘米直尺、四邊形與直角、象形圖、東南西北指南針與乘法點陣
- `audio-engine.js` — Web Audio 合成音效與廣東話語音讀題
- `questionstandard.md` — 新增小二數學題目的標準格式說明

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

### 方法一：一鍵 Fork（最簡單）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕。
2. 進入你帳號下的 `p2-math-practice` 專案頁面，點擊 **「Settings」** → **「Pages」**。
3. 在 **Build and deployment → Branch** 選擇 `main` 及 `/ (root)`，再按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬網站便會上線：`https://<你的GitHub用戶名>.github.io/p2-math-practice/`

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
git clone https://github.com/cyrustse/p2-math-practice.git
cd p2-math-practice
git remote set-url origin https://github.com/<你的GitHub用戶名>/p2-math-practice.git
git push -u origin main
```
推送後同樣前往 **Settings → Pages**，選擇 `main`（`/ (root)`）並儲存即可。

## 🌈 小學互動學習樂園系列
- 🍎 [小一數學樂園](https://cyrustse.github.io/p1-math-practice/)
- 🌟 [小二數學樂園](https://cyrustse.github.io/p2-math-practice/)
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📐 [小四數學樂園](https://cyrustse.github.io/p4-math-practice/)
- 🧮 [小五數學樂園](https://cyrustse.github.io/p5-math-practice/)
- 🎓 [小六數學樂園](https://cyrustse.github.io/p6-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
