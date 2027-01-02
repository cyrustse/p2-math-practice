// 香港教育局小二數學（EDB 2017）：5 大探險島 × 6 關 = 30 個互動＋圖示挑戰（15 互動小遊戲 + 15 選擇題）
import {
  drawPlaceValueBlocks,
  drawClock,
  drawHKMoney,
  drawRuler,
  drawQuadrilateral,
  drawAngle,
  drawPictogram,
  drawCompass,
  drawMultiplicationArray
} from './svg-helpers.js';

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '三位數王國',
    subtitle: '百位十位個位・讀寫數・比較大小',
    icon: '🧱',
    badgeName: '三位數小王者徽章',
    color: '#0ea5e9',
    bg: 'linear-gradient(135deg, #e0f2fe, #cffafe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '三位數加減山谷',
    subtitle: '進位加・退位減・加減混合與文字題',
    icon: '➕',
    badgeName: '加減計算大師徽章',
    color: '#10b981',
    bg: 'linear-gradient(135deg, #d1fae5, #dcfce7)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '乘除魔法工廠',
    subtitle: '2至9乘法口訣・基本除法・有餘數除法',
    icon: '✖️',
    badgeName: '乘除魔法師徽章',
    color: '#8b5cf6',
    bg: 'linear-gradient(135deg, #ede9fe, #fae8ff)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '度量時間商店街',
    subtitle: '米與厘米・香港紙幣硬幣・鐘面每5分鐘與年曆',
    icon: '🪙',
    badgeName: '生活度量小管家徽章',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef9c3, #ffedd5)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '圖形方向數據島',
    subtitle: '四邊形・直角認識・東南西北・象形圖',
    icon: '🧭',
    badgeName: '幾何數據探險家徽章',
    color: '#ec4899',
    bg: 'linear-gradient(135deg, #fce7f3, #ffe4e6)'
  }
];

function svgBanner(expr, subtitle = '', accent = '#0284c7', bg = '#f0f9ff') {
  return `
    <svg viewBox="0 0 320 96" class="math-svg" style="max-width:340px">
      <rect x="6" y="6" width="308" height="84" rx="14" fill="${bg}" stroke="${accent}" stroke-width="2.5"/>
      <text x="160" y="50" text-anchor="middle" font-size="22" font-weight="900" fill="#0f172a">${expr}</text>
      ${subtitle ? `<text x="160" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="${accent}">${subtitle}</text>` : ''}
    </svg>
  `;
}

export const CHALLENGES = [
  // ==================== STAGE 1: 🧱 三位數王國 (6關) ====================
  {
    id: 'p2m1',
    stageId: 'stage1',
    type: 'sort_bins',
    topic: '互動分類・比較三位數大小',
    prompt: '🧱 數字城門：請把下面 4 個三位數，分類放入「比 500 小」和「比 500 大」的箱子！',
    bins: [
      { id: 'lt500', label: '🔽 比 500 小' },
      { id: 'gt500', label: '🔼 比 500 大' }
    ],
    items: [
      { id: 's1i1', emoji: '🧱', label: '284', bin: 'lt500' },
      { id: 's1i2', emoji: '🧱', label: '503', bin: 'gt500' },
      { id: 's1i3', emoji: '🧱', label: '499', bin: 'lt500' },
      { id: 's1i4', emoji: '🧱', label: '760', bin: 'gt500' }
    ],
    explanation: '比較三位數先看百位：284、499 比 500 小；503、760 比 500 大！'
  },
  {
    id: 'p2m2',
    stageId: 'stage1',
    type: 'choice',
    topic: '三位數位值方塊',
    svg: () => drawPlaceValueBlocks(3, 4, 7),
    prompt: '看看上圖的百位板、十位棒和個位粒，它們代表哪一個三位數？',
    options: ['347', '374', '437', '743'],
    answer: '347',
    explanation: '圖中有 3 個百（300）、4 個十（40）和 7 個一（7），合起來是 347！'
  },
  {
    id: 'p2m3',
    stageId: 'stage1',
    type: 'number_picker',
    topic: '互動尋寶・找出百位是 6 的數',
    prompt: '🔎 位值尋寶：請點選出所有「百位數字是 6」的三位數！',
    hintText: '點擊所有百位是 6 的三位數（再按一次可取消）',
    numbers: [365, 608, 642, 260, 691, 516],
    correctNumbers: [608, 642, 691],
    explanation: '三位數最左邊的是百位，百位是 6 的數有 608、642 和 691！'
  },
  {
    id: 'p2m4',
    stageId: 'stage1',
    type: 'choice',
    topic: '三位數的讀法',
    svg: () => svgBanner('508', '留意中間十位是 0 應該怎樣讀', '#0284c7', '#f0f9ff'),
    prompt: '三位數「508」用中文大寫／讀法應該讀作什麼？',
    options: ['五百八', '五百零八', '五百八十', '五零八'],
    answer: '五百零八',
    explanation: '508 是 5 個百、0 個十、8 個一，十位是 0 要讀「零」，所以讀作「五百零八」。'
  },
  {
    id: 'p2m5',
    stageId: 'stage1',
    type: 'equation_builder',
    topic: '互動排排坐・三位數由小至大',
    prompt: '🏰 數字排隊：請按「由小至大」的次序，點選卡片排好這 4 個三位數！',
    tiles: ['350', '289', '412', '305'],
    targetSequence: ['289', '305', '350', '412'],
    explanation: '先比百位，百位相同再比十位：289 < 305 < 350 < 412！'
  },
  {
    id: 'p2m6',
    stageId: 'stage1',
    type: 'choice',
    topic: '數字卡組合最大三位數',
    svg: () => svgBanner('[ 3 ]   [ 8 ]   [ 1 ]', '每張數字卡只用一次', '#0284c7', '#f0f9ff'),
    prompt: '用數字卡 3、8、1 組成最大的三位數，是多少？',
    options: ['381', '813', '831', '183'],
    answer: '831',
    explanation: '要組成最大的三位數，把最大的數字放在百位（8），其次十位（3），最小個位（1），得 831！'
  },

  // ==================== STAGE 2: ➕ 三位數加減山谷 (6關) ====================
  {
    id: 'p2m7',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・估算加減結果',
    prompt: '➕ 加減估算站：請計算每張算式卡，放入「得數大於 300」和「得數小於 300」的箱子！',
    bins: [
      { id: 'gt300', label: '🔼 得數大於 300' },
      { id: 'lt300', label: '🔽 得數小於 300' }
    ],
    items: [
      { id: 's2i1', emoji: '➕', label: '180 + 150', bin: 'gt300' },
      { id: 's2i2', emoji: '➕', label: '125 + 140', bin: 'lt300' },
      { id: 's2i3', emoji: '➖', label: '520 − 190', bin: 'gt300' },
      { id: 's2i4', emoji: '➖', label: '400 − 150', bin: 'lt300' }
    ],
    explanation: '180+150=330、520−190=330（大於 300）；125+140=265、400−150=250（小於 300）！'
  },
  {
    id: 'p2m8',
    stageId: 'stage2',
    type: 'choice',
    topic: '三位數進位加法',
    svg: () => svgBanner('268 + 157 = ?', '個位滿十進一，十位滿十再進一', '#059669', '#ecfdf5'),
    prompt: '計算：268 + 157 = ？',
    options: ['415', '425', '325', '435'],
    answer: '425',
    explanation: '個位 8+7=15（寫 5 進 1）；十位 6+5+1=12（寫 2 進 1）；百位 2+1+1=4，所以答案是 425！'
  },
  {
    id: 'p2m9',
    stageId: 'stage2',
    type: 'equation_builder',
    topic: '互動砌算式・加減混合',
    prompt: '🧩 算式積木：小明原有 120 張貼紙，買多 80 張後再送走 50 張，請砌出算式「120 + 80 − 50 = 150」！',
    tiles: ['80', '−', '120', '=', '+', '150', '50'],
    targetSequence: ['120', '+', '80', '−', '50', '=', '150'],
    explanation: '120 + 80 = 200，再減 50 得 150，完整算式是 120 + 80 − 50 = 150！'
  },
  {
    id: 'p2m10',
    stageId: 'stage2',
    type: 'choice',
    topic: '三位數退位減法',
    svg: () => svgBanner('503 − 246 = ?', '十位是 0，要向百位借一當十', '#059669', '#ecfdf5'),
    prompt: '計算：503 − 246 = ？',
    options: ['257', '267', '357', '247'],
    answer: '257',
    explanation: '503 向百位退位變 400 + 90 + 13：13−6=7，9−4=5，4−2=2，結果是 257（驗算：257+246=503）！'
  },
  {
    id: 'p2m11',
    stageId: 'stage2',
    type: 'number_picker',
    topic: '互動尋寶・加 50 後達 300 或以上',
    prompt: '🔎 數字尋寶：請點選出所有「加上 50 後，結果等於 300 或以上」的數字！',
    hintText: '試試心算每個數 + 50，點選結果 ≥ 300 的數字',
    numbers: [210, 250, 280, 235, 310, 199],
    correctNumbers: [250, 280, 310],
    explanation: '250+50=300、280+50=330、310+50=360，這三個數加 50 後都達到 300 或以上！'
  },
  {
    id: 'p2m12',
    stageId: 'stage2',
    type: 'choice',
    topic: '加減混合文字題',
    svg: () => svgBanner('325 − 148 + 60 = ?', '先減賣出的，再加運來的', '#059669', '#ecfdf5'),
    prompt: '書店原有 325 本故事書，上午賣出 148 本，下午又運來 60 本，現在共有故事書多少本？',
    options: ['227 本', '237 本', '247 本', '177 本'],
    answer: '237 本',
    explanation: '先算上午剩下：325 − 148 = 177 本，再加下午運來：177 + 60 = 237 本！'
  },

  // ==================== STAGE 3: ✖️ 乘除魔法工廠 (6關) ====================
  {
    id: 'p2m13',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・2 的倍數與 5 的倍數',
    prompt: '✖️ 倍數分揀機：請把下面 4 個數，放入「2 的倍數（雙數）」或「5 的倍數（尾數 5）」箱子！',
    bins: [
      { id: 'm2', label: '🔵 2 的倍數' },
      { id: 'm5', label: '🟣 5 的倍數' }
    ],
    items: [
      { id: 's3i1', emoji: '✨', label: '14', bin: 'm2' },
      { id: 's3i2', emoji: '✨', label: '15', bin: 'm5' },
      { id: 's3i3', emoji: '✨', label: '18', bin: 'm2' },
      { id: 's3i4', emoji: '✨', label: '25', bin: 'm5' }
    ],
    explanation: '14 = 2×7、18 = 2×9（都是 2 的倍數）；15 = 5×3、25 = 5×5（都是 5 的倍數）！'
  },
  {
    id: 'p2m14',
    stageId: 'stage3',
    type: 'choice',
    topic: '基本乘法點陣',
    svg: () => drawMultiplicationArray(4, 6, '⭐', '4 行，每行有 6 粒星星'),
    prompt: '圖中有 4 行星星，每行有 6 粒，一共有星星多少粒？',
    options: ['20 粒', '24 粒', '28 粒', '10 粒'],
    answer: '24 粒',
    explanation: '4 個 6 即是 6 × 4 = 24（口訣：四六二十四），共有 24 粒星星！'
  },
  {
    id: 'p2m15',
    stageId: 'stage3',
    type: 'array_builder',
    topic: '互動乘法陣列・點亮 3 × 5',
    prompt: '⭐ 乘法點陣工場：請在下面的 20 格方陣中，點亮剛剛好「3 × 5」的星星總數！',
    rows: 4,
    cols: 5,
    targetCount: 15,
    tokenEmoji: '⭐',
    explanation: '3 × 5 = 15（口訣：三五十五），點亮 3 行 × 5 列一共 15 粒星星！'
  },
  {
    id: 'p2m16',
    stageId: 'stage3',
    type: 'choice',
    topic: '基本除法（均分）',
    svg: () => svgBanner('56 ÷ 7 = ?', '想想 7 的乘法口訣：七幾五十六？', '#7c3aed', '#f5f3ff'),
    prompt: '計算：56 ÷ 7 = ？',
    options: ['6', '7', '8', '9'],
    answer: '8',
    explanation: '因為 7 × 8 = 56（七八五十六），所以 56 ÷ 7 = 8！'
  },
  {
    id: 'p2m17',
    stageId: 'stage3',
    type: 'equation_builder',
    topic: '互動砌算式・乘法口訣',
    prompt: '🧩 算式積木：每盒有 8 塊曲奇，買 6 盒共有 48 塊，請砌出乘法算式「8 × 6 = 48」！',
    tiles: ['48', '×', '8', '=', '6'],
    targetSequence: ['8', '×', '6', '=', '48'],
    explanation: '每盒 8 塊，共 6 盒，算式是 8 × 6 = 48（六八四十八）！'
  },
  {
    id: 'p2m18',
    stageId: 'stage3',
    type: 'choice',
    topic: '簡單有餘數除法',
    svg: () => svgBanner('23 ÷ 4 = ?', '4 × 5 = 20，仲剩幾多？', '#7c3aed', '#f5f3ff'),
    prompt: '有 23 粒水果糖，平均分給 4 位小朋友，每人分得多少粒，餘下多少粒？',
    options: ['每人 5 粒，餘 3 粒', '每人 5 粒，餘 2 粒', '每人 6 粒，餘 1 粒', '每人 4 粒，餘 7 粒'],
    answer: '每人 5 粒，餘 3 粒',
    explanation: '23 ÷ 4 = 5 … 3（因為 4 × 5 = 20，23 − 20 = 3，餘數 3 小於除數 4）！'
  },

  // ==================== STAGE 4: 🪙 度量時間商店街 (6關) ====================
  {
    id: 'p2m19',
    stageId: 'stage4',
    type: 'money_builder',
    topic: '互動付款機・香港紙幣與硬幣',
    prompt: '💵 玩具店付款：一架模型車賣「67 元」，請點選香港紙幣與硬幣，湊出剛剛好 67 元！',
    targetAmount: 67,
    availableMoney: [
      { id: 'n50', type: 'note', value: 50, label: '50元紙幣' },
      { id: 'n20', type: 'note', value: 20, label: '20元紙幣' },
      { id: 'n10', type: 'note', value: 10, label: '10元紙幣' },
      { id: 'c5', type: 'coin', value: 5, label: '5元硬幣' },
      { id: 'c2', type: 'coin', value: 2, label: '2元硬幣' },
      { id: 'c1', type: 'coin', value: 1, label: '1元硬幣' }
    ],
    explanation: '50 元 + 10 元 + 5 元 + 2 元 = 67 元！'
  },
  {
    id: 'p2m20',
    stageId: 'stage4',
    type: 'choice',
    topic: '鐘面讀時（每5分鐘）',
    svg: () => drawClock(4, 35),
    prompt: '請細心看上圖的時鐘，現在是幾時幾分？',
    options: ['4 時 35 分', '5 時 35 分', '7 時 20 分', '4 時 07 分'],
    answer: '4 時 35 分',
    explanation: '紅色時針過了 4 未到 5，是 4 時；藍色分針指向 7（7 × 5 = 35 分），所以是 4 時 35 分！'
  },
  {
    id: 'p2m21',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・米 (m) 與厘米 (cm)',
    prompt: '📏 長度單位選擇：以下物件最適合用「米 (m)」還是「厘米 (cm)」量度？',
    bins: [
      { id: 'm', label: '🏟️ 適合用 米 (m)' },
      { id: 'cm', label: '✏️ 適合用 厘米 (cm)' }
    ],
    items: [
      { id: 's4i1', emoji: '🏀', label: '籃球場的長度', bin: 'm' },
      { id: 's4i2', emoji: '✏️', label: '鉛筆的長度', bin: 'cm' },
      { id: 's4i3', emoji: '🏫', label: '教室門的高度', bin: 'm' },
      { id: 's4i4', emoji: '🧽', label: '擦膠的長度', bin: 'cm' }
    ],
    explanation: '較長的物體（籃球場、教室門）適合用米 (m)；較短的文具（鉛筆、擦膠）適合用厘米 (cm)！'
  },
  {
    id: 'p2m22',
    stageId: 'stage4',
    type: 'choice',
    topic: '厘米直尺量度',
    svg: () => drawRuler(9, '水彩筆', '#10b981', 12),
    prompt: '圖中的水彩筆從 0 刻度開始量度，它長多少厘米（cm）？',
    options: ['8 cm', '9 cm', '10 cm', '11 cm'],
    answer: '9 cm',
    explanation: '水彩筆左端對準 0，右端對準 9，所以長 9 cm！'
  },
  {
    id: 'p2m23',
    stageId: 'stage4',
    type: 'equation_builder',
    topic: '互動排排坐・時間先後排序',
    prompt: '⏰ 早上時間表：請按「由早到晚」的順序，排好以下 4 個時刻！',
    tiles: ['09:05', '08:15', '09:30', '08:40'],
    targetSequence: ['08:15', '08:40', '09:05', '09:30'],
    explanation: '先比較「時」，相同再比較「分」：08:15 → 08:40 → 09:05 → 09:30！'
  },
  {
    id: 'p2m24',
    stageId: 'stage4',
    type: 'choice',
    topic: '香港貨幣付款與找贖',
    svg: () => drawHKMoney([{ type: 'note', value: 50 }]),
    prompt: '小美用一張 50 元紙幣買了一本 32 元的繪本，店員應找回多少元？',
    options: ['12 元', '18 元', '22 元', '28 元'],
    answer: '18 元',
    explanation: '50 − 32 = 18，所以應找回 18 元！'
  },

  // ==================== STAGE 5: 🧭 圖形方向數據島 (6關) ====================
  {
    id: 'p2m25',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・四個直角的圖形',
    prompt: '📐 直角檢驗室：哪些圖形「有 4 個直角」，哪些「沒有 4 個直角」？請分類！',
    bins: [
      { id: 'has4', label: '✅ 有 4 個直角' },
      { id: 'no4', label: '❌ 沒有 4 個直角' }
    ],
    items: [
      { id: 's5i1', emoji: '🟦', label: '正方形', bin: 'has4' },
      { id: 's5i2', emoji: '🟩', label: '長方形', bin: 'has4' },
      { id: 's5i3', emoji: '🔶', label: '一般菱形', bin: 'no4' },
      { id: 's5i4', emoji: '🔺', label: '三角形', bin: 'no4' }
    ],
    explanation: '正方形和長方形的四個角都是直角；一般菱形和三角形都沒有 4 個直角！'
  },
  {
    id: 'p2m26',
    stageId: 'stage5',
    type: 'choice',
    topic: '角的認識（直角）',
    svg: () => drawAngle('right'),
    prompt: '上圖中帶有紅色小正方形標記的角，屬於哪一種角？',
    options: ['直角', '比直角小的角', '比直角大的角', '不是角'],
    answer: '直角',
    explanation: '像長方形書本或三角尺的直角位一樣，帶有小正方形標記的就是「直角」！'
  },
  {
    id: 'p2m27',
    stageId: 'stage5',
    type: 'equation_builder',
    topic: '互動排排坐・東南西北順時針',
    prompt: '🧭 指南針口訣：從「北」開始，按「順時針」方向依次排好四個主要方向（上北、右東、下南、左西）！',
    tiles: ['南', '北', '西', '東'],
    targetSequence: ['北', '東', '南', '西'],
    explanation: '指南針順時針方向是：北 → 東 → 南 → 西！'
  },
  {
    id: 'p2m28',
    stageId: 'stage5',
    type: 'choice',
    topic: '四個主要方向地圖',
    svg: () => drawCompass('', { center: '公園', N: '學校', E: '圖書館', S: '郵局', W: '泳池' }),
    prompt: '看上圖的方向標記，學校在公園的哪一個方向？',
    options: ['東方', '南方', '西方', '北方'],
    answer: '北方',
    explanation: '圖中向上是北方，學校在公園的上方，所以學校在公園的北方！'
  },
  {
    id: 'p2m29',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・四邊形與非四邊形',
    prompt: '🔷 圖形分類站：請分辨以下哪些是「四邊形（有 4 條直邊）」，哪些是「非四邊形」！',
    bins: [
      { id: 'quad', label: '🔷 四邊形' },
      { id: 'nonquad', label: '⚪ 非四邊形' }
    ],
    items: [
      { id: 's5i5', emoji: '🟦', label: '正方形', bin: 'quad' },
      { id: 's5i6', emoji: '🔶', label: '菱形', bin: 'quad' },
      { id: 's5i7', emoji: '🟡', label: '圓形', bin: 'nonquad' },
      { id: 's5i8', emoji: '🔺', label: '三角形', bin: 'nonquad' }
    ],
    explanation: '正方形和菱形都有 4 條直邊和 4 個角，屬於四邊形；圓形沒有直邊、三角形只有 3 條邊，都不是四邊形！'
  },
  {
    id: 'p2m30',
    stageId: 'stage5',
    type: 'choice',
    topic: '象形圖（一格代表1個單位）',
    svg: () =>
      drawPictogram('小二班最喜歡的水果', [
        { label: '蘋果', count: 6, icon: '🍎' },
        { label: '香蕉', count: 4, icon: '🍌' },
        { label: '橙', count: 5, icon: '🍊' },
        { label: '提子', count: 3, icon: '🍇' }
      ]),
    prompt: '根據象形圖，喜歡「蘋果」的同學比喜歡「提子」的多幾人？',
    options: ['2 人', '3 人', '4 人', '9 人'],
    answer: '3 人',
    explanation: '喜歡蘋果有 6 人，喜歡提子有 3 人，相差 6 − 3 = 3 人！'
  }
];
