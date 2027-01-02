// 小二數學樂園：動態 SVG 視覺圖表元件庫
// 涵蓋：三位數位值方塊（百/十/個）、鐘面（每5分鐘）、香港紙幣與硬幣、厘米/米直尺、四邊形與直角、象形圖、四個主要方向指南針、乘法點陣

/**
 * 1. 三位數位值方塊（百位板、十位棒、個位粒，最多至 999）
 */
export function drawPlaceValueBlocks(hundreds = 0, tens = 0, ones = 0) {
  const h = Math.max(0, Math.min(9, hundreds));
  const t = Math.max(0, Math.min(9, tens));
  const o = Math.max(0, Math.min(9, ones));

  let hSvg = '';
  for (let i = 0; i < h; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 14 + col * 38;
    const y = 30 + row * 38;
    hSvg += `
      <rect x="${x}" y="${y}" width="32" height="32" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
      <line x1="${x + 11}" y1="${y}" x2="${x + 11}" y2="${y + 32}" stroke="#a7f3d0" stroke-width="0.8"/>
      <line x1="${x + 21}" y1="${y}" x2="${x + 21}" y2="${y + 32}" stroke="#a7f3d0" stroke-width="0.8"/>
      <line x1="${x}" y1="${y + 11}" x2="${x + 32}" y2="${y + 11}" stroke="#a7f3d0" stroke-width="0.8"/>
      <line x1="${x}" y1="${y + 21}" x2="${x + 32}" y2="${y + 21}" stroke="#a7f3d0" stroke-width="0.8"/>
      <text x="${x + 16}" y="${y + 20}" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">100</text>
    `;
  }

  let tSvg = '';
  for (let i = 0; i < t; i++) {
    const x = 152 + i * 13;
    tSvg += `
      <rect x="${x}" y="34" width="9" height="96" rx="2.5" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.2"/>
    `;
    for (let s = 1; s < 5; s++) {
      tSvg += `<line x1="${x}" y1="${34 + s * 19}" x2="${x + 9}" y2="${34 + s * 19}" stroke="#bae6fd" stroke-width="0.8"/>`;
    }
  }

  let oSvg = '';
  for (let i = 0; i < o; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 296 + col * 24;
    const y = 40 + row * 26;
    oSvg += `<rect x="${x}" y="${y}" width="18" height="18" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/>`;
  }

  return `
    <svg viewBox="0 0 380 165" class="math-svg" style="max-width:380px">
      <rect x="4" y="4" width="372" height="157" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="10" y="10" width="126" height="145" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
      <text x="73" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">百位（100）</text>
      ${hSvg || '<text x="73" y="92" text-anchor="middle" font-size="12" fill="#94a3b8">0 個百</text>'}

      <rect x="144" y="10" width="134" height="145" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
      <text x="211" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">十位（10）</text>
      ${tSvg || '<text x="211" y="92" text-anchor="middle" font-size="12" fill="#94a3b8">0 個十</text>'}

      <rect x="286" y="10" width="84" height="145" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
      <text x="328" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">個位（1）</text>
      ${oSvg || '<text x="328" y="92" text-anchor="middle" font-size="12" fill="#94a3b8">0 個一</text>'}
    </svg>
  `;
}

/**
 * 2. 鐘面（精準至每 5 分鐘）
 */
export function drawClock(hour = 3, minute = 0) {
  const cx = 100;
  const cy = 100;
  const r = 82;

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 - 90) * (Math.PI / 180);
    const isMajor = i % 5 === 0;
    const r1 = isMajor ? r - 10 : r - 5;
    const r2 = r - 1;
    const x1 = cx + r1 * Math.cos(angle);
    const y1 = cy + r1 * Math.sin(angle);
    const x2 = cx + r2 * Math.cos(angle);
    const y2 = cy + r2 * Math.sin(angle);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#0f172a' : '#94a3b8'}" stroke-width="${isMajor ? 2.4 : 1.1}"/>`;
  }

  let nums = '';
  for (let n = 1; n <= 12; n++) {
    const angle = (n * 30 - 90) * (Math.PI / 180);
    const nr = r - 22;
    const x = cx + nr * Math.cos(angle);
    const y = cy + nr * Math.sin(angle) + 5;
    nums += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${n}</text>`;
  }

  const minAngle = (minute * 6 - 90) * (Math.PI / 180);
  const hourAngle = (((hour % 12) * 30 + minute * 0.5) - 90) * (Math.PI / 180);

  const mx = cx + 56 * Math.cos(minAngle);
  const my = cy + 56 * Math.sin(minAngle);
  const hx = cx + 38 * Math.cos(hourAngle);
  const hy = cy + 38 * Math.sin(hourAngle);

  return `
    <svg viewBox="0 0 200 200" class="math-svg" style="max-width:200px">
      <circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      ${ticks}
      ${nums}
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="5.5" fill="#0f172a"/>
    </svg>
  `;
}

/**
 * 3. 香港紙幣與硬幣組合
 * items: 陣列，元素可為數字（100, 50, 20, 10, 5, 2, 1, 0.5）或物件 { type: 'note'|'coin', value }
 */
export function drawHKMoney(items = [20, 10, 5, 2]) {
  const normalized = items.map((it) => {
    if (typeof it === 'object' && it !== null) return it;
    if (it >= 20) return { type: 'note', value: it };
    return { type: 'coin', value: it };
  });

  const noteColors = {
    100: { fill: '#fee2e2', stroke: '#dc2626', text: '#991b1b', label: '$100' },
    50: { fill: '#d1fae5', stroke: '#059669', text: '#065f46', label: '$50' },
    20: { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a8a', label: '$20' },
    10: { fill: '#ede9fe', stroke: '#7c3aed', text: '#4c1d95', label: '$10' }
  };

  let curX = 14;
  let content = '';
  normalized.forEach((it) => {
    if (it.type === 'note') {
      const st = noteColors[it.value] || noteColors[20];
      content += `
        <g>
          <rect x="${curX}" y="22" width="76" height="44" rx="6" fill="${st.fill}" stroke="${st.stroke}" stroke-width="2.2"/>
          <rect x="${curX + 5}" y="27" width="66" height="34" rx="3" fill="none" stroke="${st.stroke}" stroke-width="0.9" stroke-dasharray="3,2"/>
          <text x="${curX + 38}" y="49" text-anchor="middle" font-size="16" font-weight="900" fill="${st.text}">${st.label}</text>
          <text x="${curX + 38}" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${it.value}元紙幣</text>
        </g>
      `;
      curX += 86;
    } else {
      const v = it.value;
      const r = v === 10 ? 22 : v === 5 ? 21 : v === 2 ? 20 : v === 1 ? 18 : 16;
      const cy = 44;
      const cx = curX + r + 2;
      let fill = '#f1f5f9';
      let stroke = '#64748b';
      let txt = `$${v}`;
      let sub = `${v}元`;
      if (v === 10) {
        fill = '#fde68a';
        stroke = '#b45309';
      } else if (v === 0.5) {
        fill = '#fef08a';
        stroke = '#ca8a04';
        txt = '5毫';
        sub = '5毫';
      }
      const innerRing =
        v === 10
          ? `<circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
          : '';
      content += `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
          ${innerRing}
          <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="${v === 0.5 ? 11 : 13}" font-weight="900" fill="#1e293b">${txt}</text>
          <text x="${cx}" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${sub}</text>
        </g>
      `;
      curX += r * 2 + 12;
    }
  });

  const width = Math.max(240, curX + 8);
  return `
    <svg viewBox="0 0 ${width} 92" class="math-svg" style="max-width:${Math.min(440, width)}px">
      <rect x="3" y="3" width="${width - 6}" height="86" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="1.6"/>
      ${content}
    </svg>
  `;
}

/**
 * 4. 厘米（cm）直尺量度圖
 */
export function drawRuler(cmLength = 7, itemName = '鉛筆', color = '#0ea5e9', maxCm = 12) {
  const startX = 24;
  const pxPerCm = 26;
  const rulerW = maxCm * pxPerCm + 24;
  const svgW = rulerW + 30;
  const objW = cmLength * pxPerCm;

  let ticks = '';
  for (let i = 0; i <= maxCm; i++) {
    const x = startX + i * pxPerCm;
    ticks += `<line x1="${x}" y1="60" x2="${x}" y2="76" stroke="#0f172a" stroke-width="1.8"/>`;
    ticks += `<text x="${x}" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">${i}</text>`;
    if (i < maxCm) {
      const mx = x + pxPerCm / 2;
      ticks += `<line x1="${mx}" y1="60" x2="${mx}" y2="69" stroke="#64748b" stroke-width="1.1"/>`;
    }
  }

  return `
    <svg viewBox="0 0 ${svgW} 112" class="math-svg" style="max-width:410px">
      <rect x="4" y="4" width="${svgW - 8}" height="104" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
      <!-- 被量度物件 -->
      <rect x="${startX}" y="22" width="${objW}" height="24" rx="6" fill="${color}" stroke="#0f172a" stroke-width="1.5"/>
      <text x="${startX + objW / 2}" y="38" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${itemName}</text>
      <!-- 虛線對齊 -->
      <line x1="${startX}" y1="46" x2="${startX}" y2="60" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="${startX + objW}" y1="46" x2="${startX + objW}" y2="60" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3,2"/>
      <!-- 直尺 -->
      <rect x="${startX - 10}" y="60" width="${rulerW}" height="38" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      ${ticks}
      <text x="${startX + maxCm * pxPerCm + 16}" y="92" font-size="10" font-weight="800" fill="#b45309">cm</text>
    </svg>
  `;
}

/**
 * 5. 四邊形（正方形、長方形、菱形、平行四邊形、梯形）
 */
export function drawQuadrilateral(shapeType = 'square', showRightAngles = true) {
  let shape = '';
  let marks = '';

  if (shapeType === 'square') {
    shape = `<rect x="65" y="25" width="90" height="90" fill="#bae6fd" stroke="#0284c7" stroke-width="3.5"/>`;
    if (showRightAngles) {
      marks = `
        <path d="M65,39 L79,39 L79,25 M141,25 L141,39 L155,39 M65,101 L79,101 L79,115 M141,115 L141,101 L155,101" fill="none" stroke="#ef4444" stroke-width="2"/>
      `;
    }
  } else if (shapeType === 'rectangle') {
    shape = `<rect x="35" y="34" width="150" height="72" fill="#a7f3d0" stroke="#059669" stroke-width="3.5"/>`;
    if (showRightAngles) {
      marks = `
        <path d="M35,48 L49,48 L49,34 M171,34 L171,48 L185,48 M35,92 L49,92 L49,106 M171,106 L171,92 L185,92" fill="none" stroke="#ef4444" stroke-width="2"/>
      `;
    }
  } else if (shapeType === 'rhombus') {
    shape = `<polygon points="110,18 168,70 110,122 52,70" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>`;
    marks = `
      <line x1="77" y1="40" x2="85" y2="48" stroke="#b45309" stroke-width="2"/>
      <line x1="135" y1="48" x2="143" y2="40" stroke="#b45309" stroke-width="2"/>
      <line x1="77" y1="100" x2="85" y2="92" stroke="#b45309" stroke-width="2"/>
      <line x1="135" y1="92" x2="143" y2="100" stroke="#b45309" stroke-width="2"/>
    `;
  } else if (shapeType === 'parallelogram') {
    shape = `<polygon points="62,34 176,34 152,106 38,106" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3.5"/>`;
  } else if (shapeType === 'trapezium') {
    shape = `<polygon points="72,34 148,34 176,106 44,106" fill="#fbcfe8" stroke="#db2777" stroke-width="3.5"/>`;
  }

  return `
    <svg viewBox="0 0 220 140" class="math-svg" style="max-width:220px">
      <rect x="4" y="4" width="212" height="132" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
      ${shape}
      ${marks}
    </svg>
  `;
}

/**
 * 6. 角的認識（直角、比直角小／銳角、比直角大／鈍角）
 */
export function drawAngle(angleType = 'right') {
  let content = '';
  if (angleType === 'right') {
    content = `
      <line x1="55" y1="108" x2="165" y2="108" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="55" y1="108" x2="55" y2="24" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M55,88 L75,88 L75,108" fill="none" stroke="#ef4444" stroke-width="2.5"/>
      <circle cx="55" cy="108" r="4.5" fill="#0f172a"/>
    `;
  } else if (angleType === 'acute') {
    content = `
      <line x1="50" y1="108" x2="170" y2="108" stroke="#10b981" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="50" y1="108" x2="132" y2="34" stroke="#10b981" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M84,108 A34,34 0 0,0 75,85" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <circle cx="50" cy="108" r="4.5" fill="#0f172a"/>
    `;
  } else {
    content = `
      <line x1="95" y1="108" x2="185" y2="108" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="95" y1="108" x2="34" y2="42" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M126,108 A31,31 0 0,0 74,85" fill="none" stroke="#ec4899" stroke-width="2.5"/>
      <circle cx="95" cy="108" r="4.5" fill="#0f172a"/>
    `;
  }

  return `
    <svg viewBox="0 0 220 135" class="math-svg" style="max-width:220px">
      <rect x="4" y="4" width="212" height="127" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
      ${content}
    </svg>
  `;
}

/**
 * 7. 象形圖（一格代表 1 個單位）
 * rows: [{ label: '蘋果', count: 5, icon?: '🍎' }, ...]
 */
export function drawPictogram(title = '最喜歡的水果', rows = [], defaultIcon = '⭐') {
  const rowH = 30;
  const topY = 38;
  const svgH = topY + rows.length * rowH + 26;
  const maxCount = Math.max(6, ...rows.map((r) => r.count));
  const svgW = Math.max(300, 96 + maxCount * 26 + 20);

  let rowsSvg = '';
  rows.forEach((r, idx) => {
    const y = topY + idx * rowH;
    const icon = r.icon || defaultIcon;
    rowsSvg += `
      <line x1="12" y1="${y + rowH - 2}" x2="${svgW - 12}" y2="${y + rowH - 2}" stroke="#e2e8f0" stroke-width="1"/>
      <text x="82" y="${y + 20}" text-anchor="end" font-size="12.5" font-weight="800" fill="#1e293b">${r.label}</text>
      <line x1="90" y1="${y + 2}" x2="90" y2="${y + rowH - 2}" stroke="#94a3b8" stroke-width="1.5"/>
    `;
    for (let c = 0; c < r.count; c++) {
      rowsSvg += `<text x="${108 + c * 25}" y="${y + 21}" text-anchor="middle" font-size="16">${icon}</text>`;
    }
  });

  return `
    <svg viewBox="0 0 ${svgW} ${svgH}" class="math-svg" style="max-width:390px">
      <rect x="4" y="4" width="${svgW - 8}" height="${svgH - 8}" rx="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      <text x="${svgW / 2}" y="25" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0369a1">📊 ${title}</text>
      ${rowsSvg}
      <text x="${svgW / 2}" y="${svgH - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">每個圖案代表 1 個單位</text>
    </svg>
  `;
}

/**
 * 8. 四個主要方向（東、南、西、北）指南針與方位地圖
 * places: { center: '公園', N: '學校', E: '圖書館', S: '郵局', W: '泳池' }
 */
export function drawCompass(highlightDir = '', places = null) {
  if (places) {
    return `
      <svg viewBox="0 0 320 200" class="math-svg" style="max-width:330px">
        <rect x="4" y="4" width="312" height="192" rx="14" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>
        <!-- 指南針小標記 -->
        <text x="284" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">北</text>
        <line x1="284" y1="30" x2="284" y2="54" stroke="#dc2626" stroke-width="2.5"/>
        <polygon points="284,28 279,38 289,38" fill="#dc2626"/>

        <!-- 十字路線 -->
        <line x1="160" y1="48" x2="160" y2="152" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="68" y1="100" x2="252" y2="100" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>

        <!-- 北 -->
        <rect x="116" y="14" width="88" height="32" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="160" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${places.N || '學校'}</text>
        <!-- 南 -->
        <rect x="116" y="154" width="88" height="32" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="160" y="174" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${places.S || '郵局'}</text>
        <!-- 西 -->
        <rect x="14" y="84" width="82" height="32" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="55" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${places.W || '泳池'}</text>
        <!-- 東 -->
        <rect x="224" y="84" width="82" height="32" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="265" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${places.E || '圖書館'}</text>
        <!-- 中心 -->
        <rect x="118" y="82" width="84" height="36" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
        <text x="160" y="104" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">${places.center || '公園'}</text>
      </svg>
    `;
  }

  const dirs = [
    { id: 'N', label: '北', x: 100, y: 26 },
    { id: 'S', label: '南', x: 100, y: 184 },
    { id: 'W', label: '西', x: 22, y: 105 },
    { id: 'E', label: '東', x: 178, y: 105 }
  ];

  return `
    <svg viewBox="0 0 200 200" class="math-svg" style="max-width:190px">
      <circle cx="100" cy="100" r="88" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/>
      <circle cx="100" cy="100" r="64" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5"/>
      <polygon points="100,38 90,100 110,100" fill="#ef4444"/>
      <polygon points="100,162 90,100 110,100" fill="#94a3b8"/>
      <polygon points="162,100 100,90 100,110" fill="#0ea5e9"/>
      <polygon points="38,100 100,90 100,110" fill="#cbd5e1"/>
      <circle cx="100" cy="100" r="8" fill="#0f172a"/>
      ${dirs
        .map(
          (d) =>
            `<text x="${d.x}" y="${d.y}" text-anchor="middle" font-size="16" font-weight="900" fill="${highlightDir === d.id ? '#dc2626' : '#0f172a'}">${d.label}</text>`
        )
        .join('')}
    </svg>
  `;
}

/**
 * 9. 乘法點陣圖（rows 行 × cols 列）
 */
export function drawMultiplicationArray(rows = 3, cols = 4, emoji = '⭐', caption = '') {
  const cell = 28;
  const padX = 24;
  const padY = 22;
  const svgW = Math.max(200, cols * cell + padX * 2);
  const svgH = rows * cell + padY * 2 + (caption ? 20 : 0);

  let items = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = padX + c * cell + cell / 2;
      const y = padY + r * cell + cell / 2 + 5;
      items += `<text x="${x}" y="${y}" text-anchor="middle" font-size="17">${emoji}</text>`;
    }
  }

  return `
    <svg viewBox="0 0 ${svgW} ${svgH}" class="math-svg" style="max-width:${Math.min(360, svgW)}px">
      <rect x="4" y="4" width="${svgW - 8}" height="${svgH - 8}" rx="14" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>
      ${items}
      ${caption ? `<text x="${svgW / 2}" y="${svgH - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">${caption}</text>` : ''}
    </svg>
  `;
}
