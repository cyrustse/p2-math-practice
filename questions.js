import {
  drawClock,
  drawAngle,
  drawShape,
  drawCompassMap
} from './svg-helpers.js';

function drawPictogram() {
  const rows = [
    { label: '蘋果', count: 5, icon: '🍎' },
    { label: '香蕉', count: 3, icon: '🍌' },
    { label: '橙', count: 6, icon: '🍊' },
    { label: '提子', count: 4, icon: '🍇' }
  ];
  const rowHtml = rows
    .map(
      (r, idx) => `
      <text x="16" y="${58 + idx * 34}" font-size="14" font-weight="600" fill="#1e293b">${r.label}</text>
      <text x="80" y="${60 + idx * 34}" font-size="22" letter-spacing="6">${r.icon.repeat(r.count)}</text>
    `
    )
    .join('');
  return `
    <svg viewBox="0 0 360 195" width="340" height="185" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="356" height="191" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="2" />
      <text x="180" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">二乙班同學最喜歡的水果（每個圖案代表 1 人）</text>
      <line x1="72" y1="36" x2="72" y2="178" stroke="#d97706" stroke-width="1.5" />
      ${rowHtml}
    </svg>
  `;
}

export const STRAND_META = {
  number: {
    id: 'number',
    label: '數範疇',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '🔢',
    notes: [
      '三位數與四位數：由右至左分別係「個位、十位、百位、千位」。',
      '三位數加減法：列直式時數位要對齊，加法滿十進一，減法唔夠減要向高位退一作十。',
      '基本乘法：熟背 2 至 9 嘅乘數表，記住「乘法交換性質」（例如 4 × 7 = 7 × 4）。',
      '基本除法：除法係乘法嘅逆運算（例如 24 ÷ 6 = 4，因為 6 × 4 = 24）。'
    ]
  },
  measures: {
    id: 'measures',
    label: '度量範疇',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📏',
    notes: [
      '長度：1 米 (m) = 100 厘米 (cm)。量度較長物件（例如課室長度）用「米」，較短物件（例如鉛筆）用「厘米」。',
      '時間：鐘面上短針係「時針」，長針係「分針」；分針每行 1 大格代表 5 分鐘。1 小時 = 60 分鐘。',
      '日曆與星期：一星期有 7 天，一年有 12 個月。',
      '貨幣：1 元 = 10 角。計價錢或找續時，先將元和角分開計。'
    ]
  },
  shape: {
    id: 'shape',
    label: '圖形與空間',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '📐',
    notes: [
      '角：直角像三角尺嘅方角（90°）；銳角比直角細；鈍角比直角大。',
      '四個方向：地圖通常上方為「北」，順時針依次係「北 → 東 → 南 → 西」。',
      '立體與平面圖形：認識角柱、圓柱、角錐、圓錐和球，以及正方形、長方形、三角形和圓形。'
    ]
  },
  data: {
    id: 'data',
    label: '數據處理',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📊',
    notes: [
      '象形圖：數清楚每一行有幾多個圖案，再睇清楚「每個圖案代表幾多個單位」（小二通常係 1 個單位）。',
      '解題技巧：「共有」用加法；「多幾多／少幾多／相差」用減法。'
    ]
  }
};

export const QUESTIONS = [
  // ================= 數範疇 (9題綜合 + 2題額外) =================
  {
    id: 'm2_1',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數',
    type: 'choice',
    inComprehensive: true,
    prompt: '在三位數「648」中，數字「6」代表多少？',
    options: ['6', '60', '600', '6000'],
    answer: '600',
    steps: [
      '由右至左數數位：8 係個位、4 係十位、6 係百位。',
      '因為「6」喺百位，所以代表 6 個百，即係 600。'
    ]
  },
  {
    id: 'm2_2',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四位數',
    type: 'choice',
    inComprehensive: true,
    prompt: '「三千零五十」用阿拉伯數字寫出來是多少？',
    options: ['3050', '3500', '3005', '350'],
    answer: '3050',
    steps: [
      '千位係 3，百位無數所以寫 0，十位係 5，個位係 0。',
      '合起來寫作 3050。'
    ]
  },
  {
    id: 'm2_3',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '加法和減法（二）',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：248 + 135 = ？',
    answer: 383,
    unit: '',
    steps: [
      '個位：8 + 5 = 13（寫 3，進 1 到十位）。',
      '十位：4 + 3 + 1 = 8。',
      '百位：2 + 1 = 3，答案係 383。'
    ]
  },
  {
    id: 'm2_4',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '加法和減法（二）',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：520 − 168 = ？',
    answer: 352,
    unit: '',
    steps: [
      '個位 0 唔夠減 8，向十位借 1：10 − 8 = 2。',
      '十位剩 1 唔夠減 6，向百位借 1：11 − 6 = 5。',
      '百位剩 4：4 − 1 = 3，答案係 352。'
    ]
  },
  {
    id: 'm2_5',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本乘法',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：7 × 8 = ？',
    answer: 56,
    unit: '',
    steps: [
      '用乘數表：「七八五十六」，所以 7 × 8 = 56。'
    ]
  },
  {
    id: 'm2_6',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本乘法應用題',
    type: 'number',
    inComprehensive: true,
    prompt: '每盒曲奇有 6 塊，媽媽買了 9 盒，共有曲奇多少塊？',
    answer: 54,
    unit: '塊',
    steps: [
      '每盒 6 塊，共 9 盒，列式：6 × 9。',
      '「六九五十四」，共有 54 塊。'
    ]
  },
  {
    id: 'm2_7',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本除法',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：42 ÷ 6 = ？',
    answer: 7,
    unit: '',
    steps: [
      '諗下 6 嘅乘數表：6 × 7 = 42。',
      '所以 42 ÷ 6 = 7。'
    ]
  },
  {
    id: 'm2_8',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本除法應用題',
    type: 'number',
    inComprehensive: true,
    prompt: '老師把 32 粒糖平均分給 4 位同學，每位同學分得多少粒？',
    answer: 8,
    unit: '粒',
    steps: [
      '「平均分」要用除法，列式：32 ÷ 4。',
      '因為 4 × 8 = 32，所以每位分得 8 粒。'
    ]
  },
  {
    id: 'm2_9',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '加減混合',
    type: 'number',
    inComprehensive: true,
    prompt: '巴士上原有 38 人，到站後有 12 人下車，又有 15 人上車，現在巴士上有多少人？',
    answer: 41,
    unit: '人',
    steps: [
      '先計下車後剩餘人數：38 − 12 = 26（人）。',
      '再加返上車人數：26 + 15 = 41（人）。'
    ]
  },
  {
    id: 'm2_10',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四位數比較',
    type: 'choice',
    inComprehensive: false,
    prompt: '以下哪一個數最大？',
    options: ['4098', '4908', '4890', '4089'],
    answer: '4908',
    steps: [
      '四個數嘅千位都係 4，比較百位：9 最大，所以 4908 最大。'
    ]
  },
  {
    id: 'm2_11',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本乘法',
    type: 'number',
    inComprehensive: false,
    prompt: '計算：9 × 4 = ？',
    answer: 36,
    unit: '',
    steps: [
      '用乘數表：「四九三十六」，所以 9 × 4 = 36。'
    ]
  },

  // ================= 度量範疇 (7題綜合 + 2題額外) =================
  {
    id: 'm2_12',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度與距離（米與厘米）',
    type: 'number',
    inComprehensive: true,
    prompt: '3 米 = ？ 厘米',
    answer: 300,
    unit: '厘米',
    steps: [
      '1 米 = 100 厘米。',
      '所以 3 米 = 3 × 100 = 300 厘米。'
    ]
  },
  {
    id: 'm2_13',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '合適的長度單位',
    type: 'choice',
    inComprehensive: true,
    prompt: '量度「課室門的高度」，以下哪一個答案最合理？',
    options: ['2 米', '2 厘米', '20 米', '20 厘米'],
    answer: '2 米',
    steps: [
      '一扇門嘅高度大約比一個大人高少少，約為 2 米（即 200 厘米）。'
    ]
  },
  {
    id: 'm2_14',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（鐘面）',
    type: 'choice',
    inComprehensive: true,
    prompt: '看圖，鐘面顯示的時間是多少？',
    svg: () => drawClock(3, 25),
    options: ['3 時 25 分', '3 時 5 分', '5 時 15 分', '3 時 20 分'],
    answer: '3 時 25 分',
    steps: [
      '短針（時針）過了 3 但未到 4，所以係 3 時。',
      '長針（分針）指著 5，每大格 5 分鐘：5 × 5 = 25 分，即 3 時 25 分。'
    ]
  },
  {
    id: 'm2_15',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（分鐘換算）',
    type: 'number',
    inComprehensive: true,
    prompt: '1 小時 20 分鐘 = ？ 分鐘',
    answer: 80,
    unit: '分鐘',
    steps: [
      '1 小時 = 60 分鐘。',
      '60 + 20 = 80 分鐘。'
    ]
  },
  {
    id: 'm2_16',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣（元和角）',
    type: 'number',
    inComprehensive: true,
    prompt: '一個 5 元硬幣、兩個 2 元硬幣和一個 1 元硬幣，合共有多少元？',
    answer: 10,
    unit: '元',
    steps: [
      '兩個 2 元係 4 元。',
      '5 + 4 + 1 = 10 元。'
    ]
  },
  {
    id: 'm2_17',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣（找續）',
    type: 'number',
    inComprehensive: true,
    prompt: '一枝鉛筆售 6 元，小美付了 20 元買 2 枝鉛筆，應找回多少元？',
    answer: 8,
    unit: '元',
    steps: [
      '2 枝鉛筆共需：6 × 2 = 12 元。',
      '找回：20 − 12 = 8 元。'
    ]
  },
  {
    id: 'm2_18',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '日曆與星期',
    type: 'number',
    inComprehensive: true,
    prompt: '3 個星期共有多少天？',
    answer: 21,
    unit: '天',
    steps: [
      '1 個星期有 7 天。',
      '3 個星期有：7 × 3 = 21 天。'
    ]
  },
  {
    id: 'm2_19',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度計算',
    type: 'number',
    inComprehensive: false,
    prompt: '一條絲帶長 1 米 40 厘米，即是多少厘米？',
    answer: 140,
    unit: '厘米',
    steps: [
      '1 米 = 100 厘米，100 + 40 = 140 厘米。'
    ]
  },
  {
    id: 'm2_20',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（鐘面）',
    type: 'choice',
    inComprehensive: false,
    prompt: '看圖，鐘面顯示的時間是多少？',
    svg: () => drawClock(8, 10),
    options: ['8 時 10 分', '8 時 2 分', '2 時 40 分', '8 時 15 分'],
    answer: '8 時 10 分',
    steps: [
      '時針指著 8，分針指著 2（2 × 5 = 10 分），即 8 時 10 分。'
    ]
  },

  // ================= 圖形與空間 (5題綜合 + 1題額外) =================
  {
    id: 'm2_21',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角的認識',
    type: 'choice',
    inComprehensive: true,
    prompt: '看圖，這是一個甚麼角？',
    svg: () => drawAngle('right'),
    options: ['直角', '銳角', '鈍角', '平角'],
    answer: '直角',
    steps: [
      '圖中兩條邊互相垂直，有一個正方形直角符號，所以係「直角」。'
    ]
  },
  {
    id: 'm2_22',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角的認識',
    type: 'choice',
    inComprehensive: true,
    prompt: '看圖，這個角比直角細，它叫做甚麼角？',
    svg: () => drawAngle('acute'),
    options: ['銳角', '直角', '鈍角', '周角'],
    answer: '銳角',
    steps: [
      '比直角細嘅角叫做「銳角」；比直角大嘅角叫做「鈍角」。'
    ]
  },
  {
    id: 'm2_23',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四個方向',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據下圖，從「學校」出發，向哪一個方向走會到達「圖書館」？',
    svg: () => drawCompassMap(),
    options: ['東方', '南方', '西方', '北方'],
    answer: '東方',
    steps: [
      '圖上方係北，右邊係東。圖書館喺學校嘅右邊，所以係東方。'
    ]
  },
  {
    id: 'm2_24',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形（一）',
    type: 'choice',
    inComprehensive: true,
    prompt: '正方形有幾多個直角？',
    options: ['4 個', '2 個', '3 個', '1 個'],
    answer: '4 個',
    steps: [
      '正方形四條邊一樣長，而且四隻角全部都係直角。'
    ]
  },
  {
    id: 'm2_25',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '立體圖形',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一種日常物件的形狀最像「圓柱體」？',
    options: ['汽水罐', '足球', '紙巾盒', '金字塔'],
    answer: '汽水罐',
    steps: [
      '汽水罐上下底係圓形，側面係曲面，屬於圓柱體；足球係球體，紙巾盒係長方體。'
    ]
  },
  {
    id: 'm2_26',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '平面圖形',
    type: 'choice',
    inComprehensive: false,
    prompt: '看圖，這個圖形叫做甚麼？',
    svg: () => drawShape('trapezium'),
    options: ['梯形', '正方形', '三角形', '圓形'],
    answer: '梯形',
    steps: [
      '這個四邊形只有一組對邊平行，叫做梯形。'
    ]
  },

  // ================= 數據處理 (4題綜合) =================
  {
    id: 'm2_27',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據象形圖，二乙班同學「最喜歡」哪一種水果？',
    svg: () => drawPictogram(),
    options: ['橙', '蘋果', '香蕉', '提子'],
    answer: '橙',
    steps: [
      '數一數各行圖案：蘋果 5 個、香蕉 3 個、橙 6 個、提子 4 個。',
      '橙有 6 個最多，所以最受歡迎係「橙」。'
    ]
  },
  {
    id: 'm2_28',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖',
    type: 'number',
    inComprehensive: true,
    prompt: '根據象形圖，喜歡「蘋果」和喜歡「提子」的同學共有多少人？',
    svg: () => drawPictogram(),
    answer: 9,
    unit: '人',
    steps: [
      '蘋果有 5 人，提子有 4 人。',
      '共有：5 + 4 = 9 人。'
    ]
  },
  {
    id: 'm2_29',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖',
    type: 'number',
    inComprehensive: true,
    prompt: '根據象形圖，喜歡「橙」的比喜歡「香蕉」的多多少人？',
    svg: () => drawPictogram(),
    answer: 3,
    unit: '人',
    steps: [
      '橙有 6 人，香蕉有 3 人。',
      '相差：6 − 3 = 3 人。'
    ]
  },
  {
    id: 'm2_30',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖',
    type: 'number',
    inComprehensive: true,
    prompt: '根據象形圖，二乙班共有多少位同學參與投票？',
    svg: () => drawPictogram(),
    answer: 18,
    unit: '人',
    steps: [
      '把所有水果嘅人數加埋：5 + 3 + 6 + 4 = 18 人。'
    ]
  }
];
