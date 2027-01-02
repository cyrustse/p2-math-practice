// 小二數學「每日 30 題」無限出題引擎（香港教育局 EDB 2017 小二課程）
// 每次呼叫 generateDaily30P2Math() 隨機生成 30 題經數學驗證的小二題目，涵蓋：
// 數範疇 (16題)、度量範疇 (7題)、圖形與空間 (4題)、數據處理 (3題)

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

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeNumericOptions(correct, minVal = 0, suffix = '', offsets = [-10, -2, -1, 1, 2, 5, 10, 20, 100]) {
  const set = new Set([`${correct}${suffix}`]);
  const shuffledOffsets = shuffle(offsets);
  for (const d of shuffledOffsets) {
    if (set.size >= 4) break;
    const cand = correct + d;
    if (cand >= minVal && cand !== correct) {
      set.add(`${cand}${suffix}`);
    }
  }
  let bump = 1;
  while (set.size < 4) {
    const cand = correct + bump;
    if (cand >= minVal) set.add(`${cand}${suffix}`);
    bump += 1;
  }
  return shuffle(Array.from(set));
}

const NAMES = ['小明', '小美', '志明', '妹妹', '哥哥', '文文', '樂樂', '欣欣'];

// 1. 三位數位值方塊（choice）
function qPlaceValueBlocks(id) {
  const h = randInt(1, 7);
  const t = randInt(0, 8);
  const o = randInt(1, 9);
  const val = h * 100 + t * 10 + o;
  const opts = new Set([String(val)]);
  const swaps = [
    h * 100 + o * 10 + t,
    t * 100 + h * 10 + o,
    val + 10,
    val - 10,
    val + 100
  ];
  for (const s of swaps) {
    if (opts.size >= 4) break;
    if (s >= 100 && s <= 999 && s !== val) opts.add(String(s));
  }
  let k = 1;
  while (opts.size < 4) {
    opts.add(String(val + k));
    k += 1;
  }
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數位值',
    type: 'choice',
    prompt: '請看圖中的百位板、十位棒和個位粒，它表示哪一個三位數？',
    svg: () => drawPlaceValueBlocks(h, t, o),
    options: shuffle(Array.from(opts)),
    answer: String(val),
    steps: [`${h} 個百是 ${h * 100}，${t} 個十是 ${t * 10}，${o} 個一是 ${o}，合起來是 ${val}。`]
  };
}

// 2. 三位數比較大小
function qCompare3Digit(id) {
  const baseH = randInt(2, 8);
  const nums = new Set();
  while (nums.size < 4) {
    const n = baseH * 100 + randInt(0, 99);
    nums.add(n);
  }
  const arr = Array.from(nums);
  const askMax = Math.random() < 0.5;
  const ans = askMax ? Math.max(...arr) : Math.min(...arr);
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數比較大小',
    type: 'choice',
    prompt: `以下哪一個三位數${askMax ? '最大' : '最小'}？`,
    options: shuffle(arr.map(String)),
    answer: String(ans),
    steps: [
      `把四個數由小至大排列：${[...arr].sort((a, b) => a - b).join(' < ')}，所以${askMax ? '最大' : '最小'}的是 ${ans}。`
    ]
  };
}

// 3. 三位數進位加法（choice）
function qAdd3DigitChoice(id) {
  const a = randInt(125, 589);
  const b = randInt(116, 999 - a);
  const sum = a + b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數進位加法',
    type: 'choice',
    prompt: `計算：${a} + ${b} = ？`,
    options: makeNumericOptions(sum, 100, '', [-100, -10, -1, 1, 10, 100, -2, 2]),
    answer: String(sum),
    steps: [`用直式把相同數位對齊相加：${a} + ${b} = ${sum}。`]
  };
}

// 4. 三位數進位加法（number）
function qAdd3DigitNumber(id) {
  const a = randInt(135, 549);
  const b = randInt(126, 950 - a);
  const sum = a + b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數進位加法',
    type: 'number',
    prompt: `請輸入答案：${a} + ${b} = ？`,
    answer: sum,
    unit: '',
    steps: [`由個位開始加起，滿十進一：${a} + ${b} = ${sum}。`]
  };
}

// 5. 三位數退位減法（choice）
function qSub3DigitChoice(id) {
  const a = randInt(320, 950);
  const b = randInt(115, a - 50);
  const diff = a - b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數退位減法',
    type: 'choice',
    prompt: `計算：${a} − ${b} = ？`,
    options: makeNumericOptions(diff, 10, '', [-100, -10, -1, 1, 10, 100, -2, 2]),
    answer: String(diff),
    steps: [`相同數位對齊相減，不夠減向高一位退一當十：${a} − ${b} = ${diff}（驗算：${diff} + ${b} = ${a}）。`]
  };
}

// 6. 三位數退位減法（number）
function qSub3DigitNumber(id) {
  const a = randInt(400, 920);
  const b = randInt(125, a - 60);
  const diff = a - b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '三位數退位減法',
    type: 'number',
    prompt: `請輸入答案：${a} − ${b} = ？`,
    answer: diff,
    unit: '',
    steps: [`計算 ${a} − ${b} = ${diff}。`]
  };
}

// 7. 加減混合運算
function qMixedAddSub(id) {
  const a = randInt(180, 480);
  const b = randInt(60, 220);
  const c = randInt(40, a + b - 50);
  const ans = a + b - c;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '加減混合運算',
    type: 'choice',
    prompt: `計算：${a} + ${b} − ${c} = ？`,
    options: makeNumericOptions(ans, 10, '', [-20, -10, -2, 2, 10, 20, 100]),
    answer: String(ans),
    steps: [`由左至右計算：先算 ${a} + ${b} = ${a + b}，再算 ${a + b} − ${c} = ${ans}。`]
  };
}

// 8. 加減生活文字題
function qAddSubWord(id) {
  const name = pick(NAMES);
  const item = pick(['故事書', '貼紙', '彈珠', '圖畫卡']);
  const unit = item === '故事書' ? '本' : item === '彈珠' ? '粒' : '張';
  const start = randInt(150, 380);
  const used = randInt(45, 130);
  const added = randInt(25, 110);
  const ans = start - used + added;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '加減混合文字題',
    type: 'choice',
    prompt: `${name}原有 ${start} ${unit}${item}，送給同學 ${used} ${unit}後，又買了 ${added} ${unit}，現在共有${item}多少${unit}？`,
    options: makeNumericOptions(ans, 10, ` ${unit}`, [-20, -10, -5, 5, 10, 20]),
    answer: `${ans} ${unit}`,
    steps: [`先算送出後剩下：${start} − ${used} = ${start - used} ${unit}。`, `再加新買的：${start - used} + ${added} = ${ans} ${unit}。`]
  };
}

// 9. 基本乘法（2-5口訣，附點陣圖）
function qMultArray(id) {
  const rows = randInt(2, 5);
  const cols = randInt(2, 6);
  const ans = rows * cols;
  const emoji = pick(['⭐', '🍎', '🎈', '🍓']);
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本乘法（2–5口訣）',
    type: 'choice',
    prompt: `圖中有 ${rows} 行圖案，每行有 ${cols} 個，一共有多少個？`,
    svg: () => drawMultiplicationArray(rows, cols, emoji, `${rows} 行，每行 ${cols} 個`),
    options: makeNumericOptions(ans, 2, ' 個', [-cols, -2, -1, 1, 2, cols, rows]),
    answer: `${ans} 個`,
    steps: [`${rows} 個 ${cols} 即是 ${cols} × ${rows} = ${ans} 個。`]
  };
}

// 10. 基本乘法（6-9口訣，number）
function qMult6to9(id) {
  const a = randInt(6, 9);
  const b = randInt(2, 9);
  const ans = a * b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本乘法（6–9口訣）',
    type: 'number',
    prompt: `請輸入答案：${a} × ${b} = ？`,
    answer: ans,
    unit: '',
    steps: [`運用乘法口訣：${a} × ${b} = ${ans}。`]
  };
}

// 11. 乘法文字題
function qMultWord(id) {
  const name = pick(NAMES);
  const perBox = randInt(3, 9);
  const boxes = randInt(3, 9);
  const ans = perBox * boxes;
  const pack = pick([
    { box: '盒', item: '曲奇', unit: '塊' },
    { box: '袋', item: '蘋果', unit: '個' },
    { box: '排', item: '益力多', unit: '支' },
    { box: '包', item: '顏色筆', unit: '支' }
  ]);
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法文字題',
    type: 'choice',
    prompt: `每${pack.box}有 ${perBox} ${pack.unit}${pack.item}，${name}買了 ${boxes} ${pack.box}，一共有${pack.item}多少${pack.unit}？`,
    options: makeNumericOptions(ans, 4, ` ${pack.unit}`, [-perBox, -boxes, -2, 2, perBox, boxes]),
    answer: `${ans} ${pack.unit}`,
    steps: [`列式計算：${perBox} × ${boxes} = ${ans} ${pack.unit}。`]
  };
}

// 12. 基本除法（均分，choice）
function qDivExactChoice(id) {
  const divisor = randInt(2, 9);
  const quotient = randInt(2, 9);
  const dividend = divisor * quotient;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本除法',
    type: 'choice',
    prompt: `計算：${dividend} ÷ ${divisor} = ？`,
    options: makeNumericOptions(quotient, 1, '', [-2, -1, 1, 2, 3]),
    answer: String(quotient),
    steps: [`因為 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${divisor} = ${quotient}。`]
  };
}

// 13. 基本除法（number）
function qDivExactNumber(id) {
  const divisor = randInt(2, 9);
  const quotient = randInt(2, 9);
  const dividend = divisor * quotient;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '基本除法',
    type: 'number',
    prompt: `請輸入答案：${dividend} ÷ ${divisor} = ？`,
    answer: quotient,
    unit: '',
    steps: [`想乘法口訣：${divisor} × ${quotient} = ${dividend}，所以答案是 ${quotient}。`]
  };
}

// 14. 有餘數除法（choice）
function qDivRemainder(id) {
  const divisor = randInt(3, 8);
  const quotient = randInt(2, 8);
  const rem = randInt(1, divisor - 1);
  const dividend = divisor * quotient + rem;
  const correct = `${quotient} … ${rem}`;
  const opts = new Set([correct]);
  const cands = [
    `${quotient} … ${rem === 1 ? 2 : rem - 1}`,
    `${quotient + 1} … ${rem}`,
    `${Math.max(1, quotient - 1)} … ${rem + 1}`,
    `${quotient} … ${Math.min(divisor - 1, rem + 1)}`,
    `${quotient + 1} … 1`
  ];
  for (const c of cands) {
    if (opts.size >= 4) break;
    opts.add(c);
  }
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '有餘數除法',
    type: 'choice',
    prompt: `計算：${dividend} ÷ ${divisor} = ？`,
    options: shuffle(Array.from(opts)),
    answer: correct,
    steps: [
      `${divisor} × ${quotient} = ${divisor * quotient}，最接近 ${dividend} 而又不大於 ${dividend}。`,
      `${dividend} − ${divisor * quotient} = ${rem}（餘數小於除數 ${divisor}），所以答案是 ${correct}。`
    ]
  };
}

// 15. 除法生活文字題
function qDivWord(id) {
  const divisor = randInt(3, 8);
  const quotient = randInt(3, 9);
  const total = divisor * quotient;
  const item = pick(['餅乾', '鉛筆', '蘋果', '貼紙']);
  const unit = item === '餅乾' ? '塊' : item === '鉛筆' ? '支' : item === '蘋果' ? '個' : '張';
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法應用題',
    type: 'choice',
    prompt: `老師把 ${total} ${unit}${item}平均分給 ${divisor} 位同學，每位同學分得${item}多少${unit}？`,
    options: makeNumericOptions(quotient, 1, ` ${unit}`, [-2, -1, 1, 2, 3]),
    answer: `${quotient} ${unit}`,
    steps: [`平均分用除法：${total} ÷ ${divisor} = ${quotient} ${unit}。`]
  };
}

// 16. 乘除互逆填數
function qMultMissing(id) {
  const a = randInt(3, 9);
  const b = randInt(2, 9);
  const prod = a * b;
  return {
    id,
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法口訣填數',
    type: 'choice',
    prompt: `算式「${a} × ？ = ${prod}」中，問號代表哪一個數字？`,
    options: makeNumericOptions(b, 1, '', [-2, -1, 1, 2, 3]),
    answer: String(b),
    steps: [`因為 ${a} × ${b} = ${prod}（或 ${prod} ÷ ${a} = ${b}），所以問號是 ${b}。`]
  };
}

// 17. 長度單位換算（m 與 cm）
function qLengthConvert(id) {
  const m = randInt(1, 5);
  const cm = randInt(5, 95);
  const totalCm = m * 100 + cm;
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '米與厘米換算',
    type: 'choice',
    prompt: `${m} 米 ${cm} 厘米（${m} m ${cm} cm）等於多少厘米（cm）？`,
    options: makeNumericOptions(totalCm, 10, ' cm', [-100, -10, 10, 100, -5, 5]),
    answer: `${totalCm} cm`,
    steps: [`1 米 = 100 厘米，所以 ${m} 米 = ${m * 100} 厘米。`, `${m * 100} + ${cm} = ${totalCm} cm。`]
  };
}

// 18. 直尺量度（附 SVG）
function qRulerMeasure(id) {
  const len = randInt(4, 11);
  const obj = pick([
    { name: '鉛筆', color: '#0ea5e9' },
    { name: '蠟筆', color: '#f97316' },
    { name: '水彩筆', color: '#10b981' },
    { name: '絲帶', color: '#ec4899' }
  ]);
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '厘米直尺量度',
    type: 'choice',
    prompt: `用直尺量度圖中的${obj.name}，它長多少厘米（cm）？`,
    svg: () => drawRuler(len, obj.name, obj.color, 12),
    options: makeNumericOptions(len, 1, ' cm', [-2, -1, 1, 2]),
    answer: `${len} cm`,
    steps: [`物件由 0 刻度起量度，另一端對準 ${len}，所以長度是 ${len} cm。`]
  };
}

// 19. 香港貨幣點算（紙幣與硬幣，附 SVG）
function qHKMoneyCount(id) {
  const combos = [
    { items: [{ type: 'note', value: 50 }, { type: 'note', value: 20 }, { type: 'coin', value: 5 }], total: 75 },
    { items: [{ type: 'note', value: 100 }, { type: 'note', value: 20 }, { type: 'coin', value: 2 }], total: 122 },
    { items: [{ type: 'note', value: 50 }, { type: 'note', value: 10 }, { type: 'coin', value: 5 }, { type: 'coin', value: 2 }], total: 67 },
    { items: [{ type: 'note', value: 20 }, { type: 'note', value: 20 }, { type: 'coin', value: 10 }, { type: 'coin', value: 1 }], total: 51 },
    { items: [{ type: 'note', value: 100 }, { type: 'note', value: 50 }, { type: 'coin', value: 5 }], total: 155 },
    { items: [{ type: 'note', value: 20 }, { type: 'note', value: 10 }, { type: 'coin', value: 5 }, { type: 'coin', value: 2 }, { type: 'coin', value: 1 }], total: 38 }
  ];
  const chosen = pick(combos);
  const desc = chosen.items.map((x) => `${x.value}元`).join(' + ');
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '香港紙幣與硬幣',
    type: 'choice',
    prompt: '圖中的香港紙幣和硬幣，合共是多少元？',
    svg: () => drawHKMoney(chosen.items),
    options: makeNumericOptions(chosen.total, 5, ' 元', [-10, -5, -2, 2, 5, 10]),
    answer: `${chosen.total} 元`,
    steps: [`把全部紙幣和硬幣相加：${desc} = ${chosen.total} 元。`]
  };
}

// 20. 貨幣付款找贖文字題
function qMoneyChange(id) {
  const name = pick(NAMES);
  const paid = pick([50, 100]);
  const price = paid === 50 ? randInt(16, 44) : randInt(32, 86);
  const change = paid - price;
  const item = pick(['圖書', '筆盒', '拼圖', '玩具車']);
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣付款與找贖',
    type: 'choice',
    prompt: `${name}用一張 ${paid} 元紙幣買了一個 ${price} 元的${item}，應找回多少元？`,
    options: makeNumericOptions(change, 1, ' 元', [-10, -2, -1, 1, 2, 10]),
    answer: `${change} 元`,
    steps: [`找贖用減法：${paid} − ${price} = ${change} 元。`]
  };
}

// 21. 鐘面讀時（每5分鐘，附 SVG）
function qClock5Min(id) {
  const hour = randInt(1, 12);
  const minute = pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]);
  const mm = String(minute).padStart(2, '0');
  const ans = `${hour} 時 ${mm} 分`;
  const wrongH = (hour % 12) + 1;
  const wrongM1 = String((minute + 5) % 60).padStart(2, '0');
  const wrongM2 = String((minute + 55) % 60).padStart(2, '0');
  const opts = shuffle(
    Array.from(
      new Set([ans, `${wrongH} 時 ${mm} 分`, `${hour} 時 ${wrongM1} 分`, `${hour} 時 ${wrongM2} 分`])
    )
  );
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '鐘面時間（每5分鐘）',
    type: 'choice',
    prompt: '請看圖中的時鐘，現在是幾時幾分？',
    svg: () => drawClock(hour, minute),
    options: opts,
    answer: ans,
    steps: [
      `紅色短針（時針）過了 ${hour} 未到 ${wrongH}，所以是 ${hour} 時。`,
      `藍色長針（分針）指住 ${minute / 5}，代表 ${minute / 5} × 5 = ${minute} 分，即 ${ans}。`
    ]
  };
}

// 22. 小時與分鐘換算
function qHourMinConvert(id) {
  const h = randInt(1, 2);
  const m = pick([10, 15, 20, 25, 30, 35, 40, 45]);
  const total = h * 60 + m;
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '小時與分鐘換算',
    type: 'choice',
    prompt: `${h} 小時 ${m} 分鐘等於多少分鐘？`,
    options: makeNumericOptions(total, 60, ' 分鐘', [-20, -10, 10, 20, -5, 5]),
    answer: `${total} 分鐘`,
    steps: [`1 小時 = 60 分鐘，${h} 小時 = ${h * 60} 分鐘，加上 ${m} 分鐘共 ${total} 分鐘。`]
  };
}

// 23. 年曆（大月小月、月份日數）
function qCalendar(id) {
  const pool = [
    {
      prompt: '以下哪一個月份有 31 日（大月）？',
      options: ['4 月', '6 月', '8 月', '11 月'],
      answer: '8 月',
      step: '大月（31 日）有 1、3、5、7、8、10、12 月，所以 8 月有 31 日。'
    },
    {
      prompt: '以下哪一個月份只有 30 日（小月）？',
      options: ['3 月', '5 月', '9 月', '10 月'],
      answer: '9 月',
      step: '小月（30 日）有 4、6、9、11 月，所以 9 月有 30 日。'
    },
    {
      prompt: '平年的 2 月有多少日？',
      options: ['28 日', '29 日', '30 日', '31 日'],
      answer: '28 日',
      step: '平年的 2 月有 28 日，閏年的 2 月有 29 日。'
    },
    {
      prompt: '3 個星期一共有多少日？',
      options: ['14 日', '21 日', '28 日', '30 日'],
      answer: '21 日',
      step: '1 個星期有 7 日，3 個星期是 7 × 3 = 21 日。'
    }
  ];
  const item = pick(pool);
  return {
    id,
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '年曆與月日',
    type: 'choice',
    prompt: item.prompt,
    options: shuffle(item.options),
    answer: item.answer,
    steps: [item.step]
  };
}

// 24. 四邊形認識（附 SVG）
function qQuadrilateral(id) {
  const shapes = [
    {
      type: 'square',
      name: '正方形',
      desc: '四條邊相等，且有 4 個直角'
    },
    {
      type: 'rectangle',
      name: '長方形',
      desc: '對邊相等，且有 4 個直角'
    },
    {
      type: 'rhombus',
      name: '菱形',
      desc: '四條邊長度相等，但四個角不一定是直角'
    },
    {
      type: 'trapezium',
      name: '梯形',
      desc: '只有一組對邊平行的四邊形'
    }
  ];
  const s = pick(shapes);
  return {
    id,
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形認識',
    type: 'choice',
    prompt: '圖中展示的是哪一種四邊形？',
    svg: () => drawQuadrilateral(s.type, true),
    options: shuffle(['正方形', '長方形', '菱形', '梯形']),
    answer: s.name,
    steps: [`這是${s.name}：${s.desc}。`]
  };
}

// 25. 角的認識（附 SVG）
function qAngleType(id) {
  const pool = [
    { type: 'right', ans: '直角', step: '這個角與三角尺的直角完全吻合，是直角。' },
    { type: 'acute', ans: '比直角小的角', step: '這個角的張開幅度比直角小（銳角）。' },
    { type: 'obtuse', ans: '比直角大的角', step: '這個角的張開幅度比直角大（鈍角）。' }
  ];
  const item = pick(pool);
  return {
    id,
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角與直角認識',
    type: 'choice',
    prompt: '觀察圖中的角，它屬於哪一種角？',
    svg: () => drawAngle(item.type),
    options: shuffle(['直角', '比直角小的角', '比直角大的角', '平線（不是角）']),
    answer: item.ans,
    steps: [item.step]
  };
}

// 26. 四個主要方向地圖（附 SVG）
function qCompassMap(id) {
  const places = { center: '公園', N: '學校', E: '圖書館', S: '郵局', W: '泳池' };
  const target = pick([
    { dir: '北方', place: places.N },
    { dir: '東方', place: places.E },
    { dir: '南方', place: places.S },
    { dir: '西方', place: places.W }
  ]);
  return {
    id,
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四個主要方向',
    type: 'choice',
    prompt: `看上圖的方位圖，「${target.place}」在公園的哪一個方向？`,
    svg: () => drawCompass('', places),
    options: shuffle(['東方', '南方', '西方', '北方']),
    answer: target.dir,
    steps: [`依照上北、下南、左西、右東，${target.place}在公園的${target.dir}。`]
  };
}

// 27. 方向相對關係
function qCompassRelative(id) {
  const pool = [
    { prompt: '小明面向北方站立，他的背後是什麼方向？', ans: '南方', step: '北與南是相反方向，面向北時背後是南方。' },
    { prompt: '小美面向東方站立，她的背後是什麼方向？', ans: '西方', step: '東與西是相反方向，面向東時背後是西方。' },
    { prompt: '志明面向北方站立，他的右手邊是什麼方向？', ans: '東方', step: '面向北時，左西右東，所以右手邊是東方。' },
    { prompt: '妹妹面向北方站立，她的左手邊是什麼方向？', ans: '西方', step: '面向北時，左西右東，所以左手邊是西方。' }
  ];
  const item = pick(pool);
  return {
    id,
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向相對位置',
    type: 'choice',
    prompt: item.prompt,
    svg: () => drawCompass(),
    options: shuffle(['東方', '南方', '西方', '北方']),
    answer: item.ans,
    steps: [item.step]
  };
}

// 28. 象形圖：最多／最少
function qPictogramMax(id) {
  const counts = shuffle([2, 4, 5, 7]);
  const rows = [
    { label: '蘋果', count: counts[0], icon: '🍎' },
    { label: '香蕉', count: counts[1], icon: '🍌' },
    { label: '橙', count: counts[2], icon: '🍊' },
    { label: '提子', count: counts[3], icon: '🍇' }
  ];
  const askMax = Math.random() < 0.5;
  const targetRow = rows.reduce((best, r) => (askMax ? (r.count > best.count ? r : best) : (r.count < best.count ? r : best)), rows[0]);
  return {
    id,
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖讀數',
    type: 'choice',
    prompt: `根據象形圖，同學最${askMax ? '喜歡' : '少選擇'}的是哪一種水果？`,
    svg: () => drawPictogram('最喜歡的水果', rows),
    options: shuffle(rows.map((r) => r.label)),
    answer: targetRow.label,
    steps: [`${targetRow.label}有 ${targetRow.count} 個圖案，是全部水果中${askMax ? '最多' : '最少'}的。`]
  };
}

// 29. 象形圖：相差比較
function qPictogramDiff(id) {
  const a = randInt(5, 8);
  const b = randInt(1, a - 2);
  const rows = [
    { label: '巴士', count: a, icon: '🚌' },
    { label: '港鐵', count: b, icon: '🚇' },
    { label: '小巴', count: randInt(2, 6), icon: '🚐' },
    { label: '步行', count: randInt(2, 6), icon: '🚶' }
  ];
  const diff = a - b;
  return {
    id,
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖比較',
    type: 'choice',
    prompt: '根據象形圖，乘搭「巴士」上學的比乘搭「港鐵」的多幾人？',
    svg: () => drawPictogram('上學交通工具', rows),
    options: makeNumericOptions(diff, 1, ' 人', [-2, -1, 1, 2, 3]),
    answer: `${diff} 人`,
    steps: [`乘搭巴士有 ${a} 人，乘搭港鐵有 ${b} 人，相差 ${a} − ${b} = ${diff} 人。`]
  };
}

// 30. 象形圖：總數
function qPictogramTotal(id) {
  const rows = [
    { label: '故事書', count: randInt(2, 5), icon: '📘' },
    { label: '漫畫書', count: randInt(2, 5), icon: '📙' },
    { label: '科學書', count: randInt(2, 5), icon: '📗' }
  ];
  const total = rows.reduce((s, r) => s + r.count, 0);
  return {
    id,
    strand: 'data',
    strandLabel: '數據處理',
    topic: '象形圖總數',
    type: 'choice',
    prompt: '根據象形圖，圖書角一共有圖書多少本？',
    svg: () => drawPictogram('圖書角借閱紀錄', rows),
    options: makeNumericOptions(total, 3, ' 本', [-3, -2, -1, 1, 2, 3]),
    answer: `${total} 本`,
    steps: [`把三類圖書數量相加：${rows.map((r) => r.count).join(' + ')} = ${total} 本。`]
  };
}

export function generateDaily30P2Math() {
  const generators = [
    qPlaceValueBlocks,
    qCompare3Digit,
    qAdd3DigitChoice,
    qAdd3DigitNumber,
    qSub3DigitChoice,
    qSub3DigitNumber,
    qMixedAddSub,
    qAddSubWord,
    qMultArray,
    qMult6to9,
    qMultWord,
    qDivExactChoice,
    qDivExactNumber,
    qDivRemainder,
    qDivWord,
    qMultMissing,
    qLengthConvert,
    qRulerMeasure,
    qHKMoneyCount,
    qMoneyChange,
    qClock5Min,
    qHourMinConvert,
    qCalendar,
    qQuadrilateral,
    qAngleType,
    qCompassMap,
    qCompassRelative,
    qPictogramMax,
    qPictogramDiff,
    qPictogramTotal
  ];

  const stamp = Date.now().toString(36);
  return shuffle(generators).map((fn, idx) => fn(`p2d_${stamp}_${idx + 1}`));
}
