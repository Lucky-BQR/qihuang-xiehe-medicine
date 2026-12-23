// 岐黄 · 协和 医学全科图文典藏 — 🎬 纯 Netter 写实解剖分层关节动态动画引擎（v3.50）
// 100% 废除任何机器人/火柴人！直接对 Netter 高清写实解剖图做 Live2D 分层关节蒙皮：
// 真实解剖肢体随滑块与自动播放 60fps 真实抬起/低头/屈肘/下蹲/前倾/迈步/扭转/踮脚，目标肌纤维实时充血透彩与流动光纹！
(function () {
  const W = 1000;
  const H = 562.5;

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, mn, mx) {
    return Math.max(mn, Math.min(mx, v));
  }

  function deg2rad(d) {
    return (d * Math.PI) / 180;
  }

  const ROLE_COL = {
    prime: { fill: '#ef4444', stroke: '#dc2626', bg: 'rgba(254,242,242,0.95)', txt: '#991b1b', dot: '#dc2626' },
    stab: { fill: '#f59e0b', stroke: '#d97706', bg: 'rgba(255,251,235,0.95)', txt: '#92400e', dot: '#d97706' },
    stretch: { fill: '#0ea5e9', stroke: '#0284c7', bg: 'rgba(240,249,255,0.95)', txt: '#075985', dot: '#0284c7' }
  };

  // ===================== 核心 Live2D 解剖动态舞台构建器（100% 纯真实 Netter 银灰解剖图 × 实时关节变形 × 同步充血！） =====================
  // cfg:
  //   viewBox: [vx, vy, vw, vh]
  //   baseHtml: 固定底座真实 Netter 银灰解剖图 + 静态区域充血层
  //   movingLayersHtml: 随角度实时 transform (rotate/translate/scale/skew) 的真实 Netter 活动肢体层（带羽化接缝遮罩 + 随动充血！）
  //   vectorsHtml: 实时动态力学箭头/重力铅垂线/角度弧/流动收缩光纹
  //   callouts: [{ id, label, valText, x, y, lx, ly, role, intensity }]  (坐标均基于 viewBox 内部实际坐标)
  //   hudTitle, hudSub, hudWarn, dial: { angleDeg, minDeg, maxDeg, displayVal, subLabel, warn }
  function renderLiveNetterStage(cfg) {
    const {
      vb = [0, 0, W, H],
      defsExtra = '',
      baseHtml = '',
      movingLayersHtml = '',
      vectorsHtml = '',
      callouts = [],
      hudTitle = '',
      hudSub = '',
      hudWarn = '',
      dial = null,
      dragAxis = 'x'
    } = cfg;

    const [vx, vy, vw, vh] = vb;
    const sc = vw / 1000; // 相对 1000 宽的比例因子，保证所有字号、圆点、线宽在不同裁切下视觉完全一致

    const calloutHtml = callouts.map((c) => {
      const rc = ROLE_COL[c.role] || ROLE_COL.prime;
      const inten = clamp(c.intensity ?? 0.8, 0.2, 1);
      const txt = c.valText ? `${c.label} · ${c.valText}` : c.label;
      const fSize = 12.2 * sc;
      const boxH = 25 * sc;
      const boxW = Math.min(230 * sc, Math.max(92 * sc, txt.length * (fSize * 0.96) + 24 * sc));
      const goLeft = c.lx < c.x;
      const boxX = goLeft ? Math.max(vx + 10 * sc, c.lx - boxW) : Math.min(vx + vw - boxW - 10 * sc, c.lx);
      const lineEndX = goLeft ? boxX + boxW : boxX;
      const midX = c.x + (lineEndX - c.x) * 0.45;
      return `
        <g class="netter-sim-pin" data-sim-jump-muscle="${escHtml(c.id || '')}" role="button" tabindex="0">
          <polyline points="${c.x.toFixed(1)},${c.y.toFixed(1)} ${midX.toFixed(1)},${c.ly.toFixed(1)} ${lineEndX.toFixed(1)},${c.ly.toFixed(1)}"
                    fill="none" stroke="#ffffff" stroke-width="${(3.4 * sc).toFixed(1)}" opacity="0.92"/>
          <polyline points="${c.x.toFixed(1)},${c.y.toFixed(1)} ${midX.toFixed(1)},${c.ly.toFixed(1)} ${lineEndX.toFixed(1)},${c.ly.toFixed(1)}"
                    fill="none" stroke="${rc.stroke}" stroke-width="${((1.4 + inten * 0.9) * sc).toFixed(1)}"/>
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${((4.2 + inten * 2) * sc).toFixed(1)}" fill="${rc.dot}" stroke="#ffffff" stroke-width="${(1.8 * sc).toFixed(1)}"/>
          <rect x="${boxX.toFixed(1)}" y="${(c.ly - boxH * 0.5).toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="${(boxH * 0.5).toFixed(1)}"
                fill="${rc.bg}" stroke="${rc.stroke}" stroke-width="${((1.1 + inten * 0.6) * sc).toFixed(1)}"/>
          <circle cx="${(boxX + 11 * sc).toFixed(1)}" cy="${c.ly.toFixed(1)}" r="${(3.8 * sc).toFixed(1)}" fill="${rc.dot}"/>
          <text x="${(boxX + 19 * sc).toFixed(1)}" y="${(c.ly + fSize * 0.35).toFixed(1)}" fill="${rc.txt}" font-size="${fSize.toFixed(1)}" font-weight="800">${escHtml(txt)}</text>
        </g>
      `;
    }).join('');

    // 右下角精致医疗电子量角器
    let dialHtml = '';
    if (dial) {
      const r = 48 * sc;
      const cx = vx + vw - 66 * sc;
      const cy = vy + vh - 66 * sc;
      const pct = clamp((dial.angleDeg - dial.minDeg) / Math.max(1, dial.maxDeg - dial.minDeg), 0, 1);
      const startA = -210, endA = 30;
      const curA = startA + pct * (endA - startA);
      const pt = (aDeg, rad) => [cx + Math.cos(deg2rad(aDeg)) * rad, cy + Math.sin(deg2rad(aDeg)) * rad];
      const [sx, sy] = pt(startA, r - 8 * sc);
      const [ex, ey] = pt(endA, r - 8 * sc);
      const [px, py] = pt(curA, r - 8 * sc);
      const [nx, ny] = pt(curA, r - 17 * sc);
      const largeArc = (curA - startA) > 180 ? 1 : 0;
      const col = dial.warn ? '#dc2626' : '#0f766e';
      dialHtml = `
        <g>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 7 * sc).toFixed(1)}" fill="rgba(255,255,255,0.93)" stroke="${dial.warn ? '#f59e0b' : '#cbd5e1'}" stroke-width="${(1.6 * sc).toFixed(1)}"/>
          <path d="M${sx.toFixed(1)},${sy.toFixed(1)} A${(r - 8 * sc).toFixed(1)},${(r - 8 * sc).toFixed(1)} 0 1 1 ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="#e2e8f0" stroke-width="${(6.5 * sc).toFixed(1)}" stroke-linecap="round"/>
          ${pct > 0.01 ? `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} A${(r - 8 * sc).toFixed(1)},${(r - 8 * sc).toFixed(1)} 0 ${largeArc} 1 ${px.toFixed(1)},${py.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(6.5 * sc).toFixed(1)}" stroke-linecap="round"/>` : ''}
          <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${col}" stroke-width="${(2.4 * sc).toFixed(1)}" stroke-linecap="round"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(4 * sc).toFixed(1)}" fill="${col}"/>
          <text x="${cx.toFixed(1)}" y="${(cy + 18 * sc).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="${(15 * sc).toFixed(1)}" font-weight="900">${escHtml(dial.displayVal)}</text>
          <text x="${cx.toFixed(1)}" y="${(cy + 31 * sc).toFixed(1)}" text-anchor="middle" fill="#475569" font-size="${(9.8 * sc).toFixed(1)}" font-weight="700">${escHtml(dial.subLabel)}</text>
        </g>
      `;
    }

    // 顶部精致半透明悬浮数据 HUD
    const hudW = Math.min(vw * 0.56, Math.max(310 * sc, Math.max(hudTitle.length * 16.5, hudSub.length * 12, (hudWarn || '').length * 12) * sc + 30 * sc));
    const hudH = (hudWarn ? 70 : 50) * sc;
    const hudHtml = `
      <g>
        <rect x="${(vx + 14 * sc).toFixed(1)}" y="${(vy + 12 * sc).toFixed(1)}" width="${hudW.toFixed(1)}" height="${hudH.toFixed(1)}" rx="${(11 * sc).toFixed(1)}"
              fill="rgba(255,255,255,0.92)" stroke="#cbd5e1" stroke-width="${(1.2 * sc).toFixed(1)}"/>
        <text x="${(vx + 25 * sc).toFixed(1)}" y="${(vy + 33 * sc).toFixed(1)}" fill="#0f172a" font-size="${(15.5 * sc).toFixed(1)}" font-weight="900">${escHtml(hudTitle)}</text>
        <text x="${(vx + 25 * sc).toFixed(1)}" y="${(vy + 50 * sc).toFixed(1)}" fill="#475569" font-size="${(11.4 * sc).toFixed(1)}" font-weight="700">${escHtml(hudSub)}</text>
        ${hudWarn ? `<text x="${(vx + 25 * sc).toFixed(1)}" y="${(vy + 69 * sc).toFixed(1)}" fill="#dc2626" font-size="${(11.2 * sc).toFixed(1)}" font-weight="800">${escHtml(hudWarn)}</text>` : ''}
        <rect x="${(vx + vw - 134 * sc).toFixed(1)}" y="${(vy + 12 * sc).toFixed(1)}" width="${(120 * sc).toFixed(1)}" height="${(24 * sc).toFixed(1)}" rx="${(12 * sc).toFixed(1)}"
              fill="rgba(15,118,110,0.92)" stroke="#ffffff" stroke-width="${(1.2 * sc).toFixed(1)}"/>
        <text x="${(vx + vw - 74 * sc).toFixed(1)}" y="${(vy + 27.5 * sc).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="${(11 * sc).toFixed(1)}" font-weight="800">🎬 写实解剖动态</text>
      </g>
    `;

    return `
      <div class="live-netter-frame">
        <svg class="sim-svg live-netter-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" data-sim-drag="${dragAxis}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <!-- 右侧同款高级银灰 3D 肌肉雕塑滤镜（将微黄纸底拉至 100% 纯白 #ffffff，所有分层旋转肢体零边缘框！） -->
            <filter id="ln_gray">
              <feColorMatrix type="saturate" values="0"/>
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.26" intercept="-0.11"/>
                <feFuncG type="linear" slope="1.26" intercept="-0.11"/>
                <feFuncB type="linear" slope="1.27" intercept="-0.11"/>
              </feComponentTransfer>
            </filter>
            <!-- 关节软边羽化模糊：让分层旋转的真实 Netter 肢体完美无缝衔接！ -->
            <filter id="ln_feather" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="${(7 * sc).toFixed(1)}"/>
            </filter>
            <filter id="ln_spot_blur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="${(16 * sc).toFixed(1)}"/>
            </filter>
            ${defsExtra}
          </defs>
          <!-- 100% 纯白无缝底板（与提纯后 Netter 纸底完美等色，旋转肢体彻底隐形零白框！） -->
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#ffffff"/>
          ${baseHtml}
          ${movingLayersHtml}
          ${vectorsHtml}
          ${calloutHtml}
          ${dialHtml}
          ${hudHtml}
        </svg>
      </div>
    `;
  }

  // 帮助函数：在真实 Netter 图像上叠加一块随角度实时充血透彩的柔和肌纤维高亮层
  function buildColorSpotDefsAndLayer(imgSrc, spots, prefix = 'sp') {
    let defs = '';
    let layers = '';
    spots.forEach((sp, i) => {
      const id = `${prefix}_${i}`;
      const rc = ROLE_COL[sp.role] || ROLE_COL.prime;
      const inten = clamp(sp.intensity ?? 0.8, 0.12, 1);
      const rx = (sp.rx || 36) * (0.85 + inten * 0.42);
      const ry = (sp.ry || 48) * (0.85 + inten * 0.42);
      defs += `
        <mask id="m_${id}">
          <rect x="0" y="0" width="${W}" height="${H}" fill="#000"/>
          <g filter="url(#ln_spot_blur)" transform="translate(${sp.x.toFixed(1)},${sp.y.toFixed(1)}) rotate(${sp.rot || 0})">
            <ellipse cx="0" cy="0" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#fff"/>
          </g>
        </mask>
      `;
      layers += `
        <g mask="url(#m_${id})" opacity="${(0.35 + inten * 0.65).toFixed(2)}">
          <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
          <rect x="0" y="0" width="${W}" height="${H}" fill="${rc.fill}" opacity="${(0.35 + inten * 0.38).toFixed(2)}" style="mix-blend-mode:color;"/>
          <rect x="0" y="0" width="${W}" height="${H}" fill="${rc.fill}" opacity="${(0.08 + inten * 0.16).toFixed(2)}" style="mix-blend-mode:multiply;"/>
        </g>
      `;
    });
    return { defs, layers };
  }

  // 帮助函数：在真实肌纤维上绘制 60fps 动态收缩/牵伸流光箭弧
  function buildFlowArc(x1, y1, cx, cy, x2, y2, role = 'prime', sc = 1) {
    const col = role === 'stretch' ? '#0ea5e9' : (role === 'stab' ? '#f59e0b' : '#ef4444');
    const cls = role === 'stretch' ? 'anim-flow-stretch' : 'anim-flow-contract';
    return `
      <path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"
            fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="${(4.2 * sc).toFixed(1)}" stroke-linecap="round"/>
      <path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"
            fill="none" stroke="${col}" stroke-width="${(2.6 * sc).toFixed(1)}" stroke-dasharray="${(8 * sc).toFixed(1)} ${(6 * sc).toFixed(1)}" stroke-linecap="round" class="${cls}"/>
    `;
  }

  // ===================== 一、206 块全身骨骼 × 639 块骨骼肌权威构成 =====================
  const SKELETON_206 = {
    totalBones: 206,
    totalMuscles: 639,
    groups: [
      {
        part: '中轴骨（80 块）',
        color: '#0284c7',
        items: [
          { name: '颅骨（29 块）', detail: '脑颅 8 块（额/顶2/颞2/枕/蝶/筛）＋ 面颅 15 块（上颌2/颧2/鼻2/下颌1等）＋ 听小骨 6 块 ＋ 舌骨 1 块' },
          { name: '脊柱骨（26 块）', detail: '颈椎 7（C1–C7）＋ 胸椎 12（T1–T12）＋ 腰椎 5（L1–L5）＋ 骶骨 1（5块融合）＋ 尾骨 1（3–5块融合）' },
          { name: '胸廓骨（25 块）', detail: '胸骨 1 块（柄/体/剑突）＋ 肋骨 24 块（1–7 真肋、8–10 假肋、11–12 浮肋）' }
        ]
      },
      {
        part: '附肢骨（126 块）',
        color: '#0f766e',
        items: [
          { name: '上肢骨（64 块）', detail: '肩带 4 块（锁骨 2 + 肩胛骨 2）＋ 自由上肢 60 块（肱骨2、尺骨2、桡骨2、腕骨16、掌骨10、指骨28）' },
          { name: '下肢骨（62 块）', detail: '骨盆带 2 块（左右髋骨，由髂/坐/耻骨融合）＋ 自由下肢 60 块（股骨2、髌骨2、胫骨2、腓骨2、跗骨14、跖骨10、趾骨28）' }
        ]
      }
    ],
    muscleBreakdown: [
      { area: '头面与颈部肌群', total: '约 110+ 块', note: '含表情肌、咀嚼肌、舌骨上下肌、斜角肌、胸锁乳突肌与枕下肌群（本站精选 9 组临床核心肌）' },
      { area: '躯干、背脊与核心肌群', total: '约 200+ 块', note: '含胸背大肌、肩袖、竖脊肌、多裂肌、肋间肌、膈肌、腹壁四层与盆底肌（本站精选 21 组核心肌）' },
      { area: '上肢与手部精细肌群', total: '约 120+ 块', note: '含三角肌、肱二/三头肌、前臂屈伸旋前旋后肌及手掌鱼际骨间肌（本站精选 9 组核心肌）' },
      { area: '下肢、髋臀与足底肌群', total: '约 200+ 块', note: '含髂腰肌、臀大中小与深层六外旋肌、股四头/腘绳/内收肌、小腿与足底四层内在肌（本站精选 21 组核心肌）' }
    ]
  };

  // ===================== 二、8 大全身经典动作（100% 纯真实 Netter 解剖分层动态动画！）=====================
  const SCENES = [
    // ---------- 1. 抬臂上举（真实 Netter 胸廓 + 真实 Netter 肌肉手臂实时抬起 0°→170° + 真实肩胛骨 2:1 上旋！）----------
    {
      id: 'shoulder_abd',
      icon: '🙋',
      name: '抬臂上举（真实解剖抬臂 × 肩胛 2:1 上旋）',
      short: '抬臂上举',
      min: 0,
      max: 180,
      defaultVal: 95,
      unit: '°',
      dragHint: '直接看真实 Netter 肌肉手臂缓缓外展高举，同时右侧真实肩胛骨 2:1 上旋、冈上肌与三角肌实时充血变红！',
      compute(val) {
        const a = clamp(val, 0, 180);
        const scapRot = a <= 30 ? a * 0.1 : Math.min(60, 3 + (a - 30) * 0.38);
        const ghAngle = a - scapRot;
        const inPainArc = a >= 60 && a <= 120;
        const supraLoad = Math.round(a <= 45 ? 95 : Math.max(45, 95 - (a - 45) * 0.35));
        const deltLoad = Math.round(clamp(a * 1.05, 15, 100));
        const serrLoad = Math.round(a < 30 ? 20 : clamp(20 + (a - 30) * 0.65, 20, 100));
        const stretchLoad = Math.round(clamp((a / 180) * 100, 5, 100));

        const torsoImg = './assets/images/rehab-muscles-shoulder-back.jpg';
        const armImg = './assets/images/rehab-muscles-arm-forearm.jpg';

        // 左右两具 Netter 人像各自向外拉开黄金呼吸通道：
        // 左正面胸廓向左微移 -44px（微缩 0.90），右背面躯干向右微移 +46px（微缩 0.90），中间留足 190px+ 阔绰舞台，
        // 即使手臂水平/125° 高举也 100% 零压迫、零重叠右侧背面肩膀！
        const leftShiftX = -44, leftShiftY = 22, leftScale = 0.90;
        const rightShiftX = 46, rightShiftY = 22, rightScale = 0.90;
        const shX = 422 * leftScale + leftShiftX; // ≈ 336
        const shY = 236 * leftScale + leftShiftY; // ≈ 234
        const armRot = 10 - a * 0.84; // 0°自然下垂贴身 → 90°精准平举 → 180°帅气过顶

        const baseSpots = buildColorSpotDefsAndLayer(torsoImg, [
          { x: 340, y: 259, rx: 56, ry: 48, rot: -6, role: 'stretch', intensity: stretchLoad / 100 }, // 胸大肌拉伸
          { x: 370, y: 377, rx: 32, ry: 44, rot: 22, role: 'prime', intensity: serrLoad / 100 }, // 前锯肌
          { x: 660, y: 180, rx: 40, ry: 28, rot: -20, role: 'stab', intensity: serrLoad / 100 }, // 上斜方肌
          { x: 640, y: 394, rx: 48, ry: 56, rot: -18, role: 'stretch', intensity: stretchLoad / 100 } // 背阔肌拉伸
        ], 'shb');

        const scapSpots = buildColorSpotDefsAndLayer(torsoImg, [
          { x: 835, y: 217, rx: 38, ry: 22, rot: -10, role: 'prime', intensity: supraLoad / 100 }, // 冈上肌
          { x: 845, y: 270, rx: 44, ry: 30, rot: -14, role: 'stab', intensity: 0.78 } // 冈下肌
        ], 'shsc');

        const armSpots = buildColorSpotDefsAndLayer(armImg, [
          { x: 238, y: 112, rx: 36, ry: 50, rot: 8, role: 'prime', intensity: deltLoad / 100 } // 三角肌充血
        ], 'sharm');

        const defsExtra = `
          ${baseSpots.defs}
          ${scapSpots.defs}
          ${armSpots.defs}
          <!-- 左半正面胸廓裁切遮罩（严控在 x<500 且平滑擦除原静止左臂） -->
          <mask id="sh_left_torso">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="0" width="500" height="562.5" fill="#fff"/>
            <path d="M408,186 L505,186 L505,562.5 L396,562.5 L402,278 Z" fill="#000" filter="url(#ln_feather)"/>
          </mask>
          <!-- 右半背面躯干裁切遮罩（严控在 x>505 且擦除动态肩胛区交由旋转层接管） -->
          <mask id="sh_right_torso">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="505" y="0" width="495" height="562.5" fill="#fff"/>
            <ellipse cx="878" cy="295" rx="92" ry="128" fill="#000" filter="url(#ln_feather)"/>
          </mask>
          <!-- 精准羽化抠出 armImg 纯写实肌肉手臂（严格沿三角肌前缘切齐，不含胸肌拖影！） -->
          <mask id="sh_live_arm">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <path d="M202,66 C236,54 262,76 266,142 L260,222 L240,308 L208,418 L198,535 L104,535 L116,422 L168,292 L198,168 Z" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <!-- 羽化抠出背面真实右肩胛骨与肩袖上臂 -->
          <mask id="sh_live_scap">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <ellipse cx="878" cy="295" rx="92" ry="128" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <!-- 左半正面胸廓（向左微移腾出宽阔抬臂舞台） -->
          <g transform="translate(${leftShiftX}, ${leftShiftY}) scale(${leftScale})">
            <g mask="url(#sh_left_torso)">
              <image href="${torsoImg}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${baseSpots.layers}
            </g>
          </g>
          <!-- 右半背面躯干（向右微移确保与抬起的手掌零重叠！） -->
          <g transform="translate(${rightShiftX}, ${rightShiftY}) scale(${rightScale})">
            <g mask="url(#sh_right_torso)">
              <image href="${torsoImg}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${baseSpots.layers}
            </g>
          </g>
        `;

        const movingLayersHtml = `
          <!-- 动态层 1：右侧背面真实 Netter 肩胛骨与冈上肌随抬臂 2:1 实时上回旋！ -->
          <g transform="translate(${rightShiftX}, ${rightShiftY}) scale(${rightScale}) rotate(${(-scapRot * 0.44).toFixed(1)}, 824, 295)">
            <g mask="url(#sh_live_scap)">
              <image href="${torsoImg}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${scapSpots.layers}
            </g>
          </g>

          <!-- 动态层 2：左侧真实 Netter 肌肉手臂（比例 0.62 精准匹配胸廓，高举 0°→180° 绝不压右图！） -->
          <g transform="translate(${shX.toFixed(1)}, ${shY.toFixed(1)}) rotate(${armRot.toFixed(1)}) scale(-0.62, 0.62) translate(-236, -110)">
            <g mask="url(#sh_live_arm)">
              <image href="${armImg}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${armSpots.layers}
            </g>
          </g>
        `;

        const armEndRad = deg2rad(90 + armRot);
        const arX = shX + Math.cos(armEndRad) * 86;
        const arY = shY + Math.sin(armEndRad) * 86;

        const rPt = (x, y) => [x * rightScale + rightShiftX, y * rightScale + rightShiftY];
        const lPt = (x, y) => [x * leftScale + leftShiftX, y * leftScale + leftShiftY];
        const [pecX, pecY] = lPt(340, 266);
        const [serX, serY] = lPt(370, 377);
        const [supX, supY] = rPt(835, 217);
        const [utX, utY] = rPt(660, 180);
        const [latX, latY] = rPt(640, 394);

        const vectorsHtml = `
          <!-- 60°–120° 撞击敏感弧扇形与动态抬臂角度指示 -->
          <path d="M${shX.toFixed(1)},${(shY + 84).toFixed(1)} A84,84 0 0 0 ${shX.toFixed(1)},${(shY - 84).toFixed(1)}" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.65"/>
          <path d="M${shX.toFixed(1)},${shY.toFixed(1)} L${(shX + 72).toFixed(1)},${(shY + 42).toFixed(1)} A84,84 0 0 0 ${(shX + 72).toFixed(1)},${(shY - 42).toFixed(1)} Z"
                fill="${inPainArc ? 'rgba(245,158,11,0.28)' : 'rgba(245,158,11,0.08)'}"/>
          ${buildFlowArc(pecX, pecY, shX - 10, shY + 10, arX, arY, 'stretch', 1)}
          ${buildFlowArc(supX - 30, supY - 6, supX + 4, supY - 12, supX + 42, supY + 6, 'prime', 1)}
          <circle cx="${shX.toFixed(1)}" cy="${shY.toFixed(1)}" r="5.5" fill="#0f766e" stroke="#fff" stroke-width="2"/>
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: `抬臂外展：${a}°`,
          hudSub: `盂肱关节 ${Math.round(ghAngle)}° ＋ 肩胛骨真实上旋 ${Math.round(scapRot)}°`,
          hudWarn: inPainArc ? '⚠ 处于 60°–120° 肩峰下撞击敏感弧！' : '',
          dial: { angleDeg: a, minDeg: 0, maxDeg: 180, displayVal: `${a}°`, subLabel: `肩胛+${Math.round(scapRot)}°`, warn: inPainArc },
          callouts: [
            { id: 'deltoid', label: '三角肌发力', valText: `${deltLoad}%`, x: shX + 10, y: shY - 8, lx: 418, ly: 102, role: 'prime', intensity: deltLoad / 100 },
            { id: 'supraspinatus', label: '冈上肌启动', valText: `${supraLoad}%`, x: supX, y: supY, lx: 790, ly: 82, role: 'prime', intensity: supraLoad / 100 },
            { id: 'serratus-anterior', label: '前锯肌上旋', valText: `${serrLoad}%`, x: serX, y: serY, lx: 12, ly: 462, role: 'prime', intensity: serrLoad / 100 },
            { id: 'upper-trapezius', label: '上斜方肌力偶', valText: `${serrLoad}%`, x: utX, y: utY, lx: 565, ly: 66, role: 'stab', intensity: serrLoad / 100 },
            { id: 'latissimus-dorsi', label: '背阔肌被拉长', valText: `${stretchLoad}%`, x: latX, y: latY, lx: 525, ly: 492, role: 'stretch', intensity: stretchLoad / 100 }
          ],
          dragAxis: 'y'
        });

        const phase = a < 20
          ? '启动期（0°–20°）：冈上肌率先启动外展，并将肱骨头向内下拉稳定在肩盂中心'
          : (a <= 90
            ? '中段主力期（20°–90°）：三角肌中束爆发主力，肩袖下压防撞击，肩胛开始上回旋'
            : (a <= 140
              ? '高举疼痛弧过渡（90°–140°）：前锯肌 ＋ 上/下斜方肌形成黄金力偶驱动肩胛骨大幅上旋'
              : '完全过顶终末期（140°–180°）：需胸椎微伸展配合，背阔肌与胸大肌被拉至最长！'));

        return {
          svg,
          phase,
          metrics: [
            { label: '当前抬臂角度', value: `${a}°`, tone: inPainArc ? 'warn' : 'ok' },
            { label: '肩胛骨上回旋', value: `${Math.round(scapRot)}°`, tone: 'info' },
            { label: '三角肌发力比', value: `${deltLoad}%`, tone: 'hot' },
            { label: '背阔/胸肌拉伸度', value: `${stretchLoad}%`, tone: 'cool' }
          ],
          prime: [
            { id: 'supraspinatus', name: '冈上肌（0–30°启动核心）' },
            { id: 'deltoid', name: '三角肌中束（主力外展）' },
            { id: 'serratus-anterior', name: '前锯肌（驱动肩胛上旋）' }
          ],
          stabilizers: [
            { id: 'infraspinatus', name: '冈下肌/小圆肌（下压防撞击）' },
            { id: 'mid-lower-trapezius', name: '中下斜方肌（锚定沉肩）' },
            { id: 'upper-trapezius', name: '上斜方肌（协同上旋）' }
          ],
          stretched: [
            { id: 'latissimus-dorsi', name: '背阔肌（高举被大幅拉长）' },
            { id: 'pectoralis-major', name: '胸大肌（外展拉长）' },
            { id: 'pectoralis-minor', name: '胸小肌（短缩会卡死肩胛！）' }
          ],
          biomechTip: '凹凸定律黄金法则：抬臂时肱骨头在肩盂上**向上滚动**，同时必须由肩袖肌群将其**向下滑动**！若胸小肌过紧或前锯肌无力导致肩胛骨不跟着上旋，抬到 60°–120° 必然夹痛冈上肌腱！'
        };
      }
    },

    // ---------- 2. 低头刷手机（真实 Netter 侧面肌肉头颅实时向前低头 0°→50° + 颈后肌同步暴红充血！）----------
    {
      id: 'neck_phone',
      icon: '📱',
      name: '低头刷手机（真实头颈前倾 × 27kg 负重）',
      short: '低头颈椎',
      min: 0,
      max: 60,
      defaultVal: 42,
      unit: '°',
      dragHint: '观察左侧真实 Netter 肌肉头颅实时向前低下，右侧枕下肌与肩胛提肌同步充血飙红至 27.2 kg！',
      compute(val) {
        const a = clamp(val, 0, 60);
        const loadKg = (5 + a * 0.37).toFixed(1);
        const danger = a >= 30;
        const strainPct = Math.round((a / 60) * 100);
        const inten = clamp(0.2 + (a / 60) * 0.8, 0.2, 1);
        const img = './assets/images/rehab-muscles-head-neck.jpg';

        const pivX = 218, pivY = 390; // 左侧 C7 颈胸枢纽轴心（实测网格精确坐标）
        const tilt = a * 0.54; // 真实向前低头顺时针旋转角
        const earOffset = a * 1.45; // 头颅重心铅垂线偏移量

        const headSpots = buildColorSpotDefsAndLayer(img, [
          { x: 258, y: 336, rx: 28, ry: 64, rot: -24, role: 'stretch', intensity: inten }, // 胸锁乳突肌短缩
          { x: 220, y: 372, rx: 24, ry: 44, rot: -14, role: 'stretch', intensity: inten * 0.85 } // 斜角肌
        ], 'nkh');

        const backSpots = buildColorSpotDefsAndLayer(img, [
          { x: 755, y: 203, rx: 34, ry: 22, rot: -16, role: 'prime', intensity: inten }, // 枕下肌群
          { x: 785, y: 281, rx: 24, ry: 54, rot: -12, role: 'prime', intensity: inten }, // 肩胛提肌
          { x: 695, y: 253, rx: 28, ry: 46, rot: -16, role: 'prime', intensity: inten }, // 头夹肌
          { x: 635, y: 338, rx: 46, ry: 38, rot: -24, role: 'prime', intensity: inten } // 上斜方肌
        ], 'nkb');

        const defsExtra = `
          ${headSpots.defs}
          ${backSpots.defs}
          <!-- 左下半固定胸肩保留至颈根（微叠防裂） + 右半后背完整保留 -->
          <mask id="nk_base_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#fff"/>
            <path d="M50,0 L485,0 L485,374 Q265,388 50,362 Z" fill="#000" filter="url(#ln_feather)"/>
          </mask>
          <!-- 左上半真实 Netter 写实肌肉头颅与上颈（绕 C7 真实前倾低头，下沿柔和重叠无缝！） -->
          <mask id="nk_head_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <path d="M50,0 L485,0 L485,398 Q265,416 50,388 Z" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <g mask="url(#nk_base_mask)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
            ${backSpots.layers}
          </g>
        `;

        const movingLayersHtml = `
          <!-- 真实 Netter 头颈前倾动画层 -->
          <g transform="rotate(${tilt.toFixed(1)}, ${pivX}, ${pivY})">
            <g mask="url(#nk_head_mask)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${headSpots.layers}
            </g>
          </g>
        `;

        const vectorsHtml = `
          <!-- 理想耳肩垂直铅垂线（绿）vs 实际头颅前移偏移线（红） -->
          <line x1="${pivX}" y1="86" x2="${pivX}" y2="520" stroke="#10b981" stroke-width="2" stroke-dasharray="6 4"/>
          <line x1="${(pivX + earOffset).toFixed(1)}" y1="150" x2="${(pivX + earOffset).toFixed(1)}" y2="505" stroke="${danger ? '#ef4444' : '#f59e0b'}" stroke-width="2" stroke-dasharray="4 3"/>
          ${a > 4 ? `
            <line x1="${pivX}" y1="496" x2="${(pivX + earOffset).toFixed(1)}" y2="496" stroke="#dc2626" stroke-width="3"/>
            <text x="${(pivX + earOffset + 8).toFixed(1)}" y="500" fill="#dc2626" font-size="12.5" font-weight="900">偏移 +${Math.round(a * 0.18)}cm</text>
          ` : ''}
          ${buildFlowArc(650, 385, 700, 300, 755, 202, 'prime', 1)}
          <circle cx="${pivX}" cy="${pivY}" r="6" fill="${danger ? '#dc2626' : '#0f766e'}" stroke="#fff" stroke-width="2"/>
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: `低头角度：${a}° · 颈椎负重 ${loadKg} kg`,
          hudSub: a < 15 ? '✅ 理想耳肩铅垂力线，颈肌最省力' : `头颅力臂前移 · 颈后肌过劳度 ${strainPct}%`,
          hudWarn: danger ? '🚨 相当于脖子持续挂 4–5 颗保龄球，易生富贵包！' : '',
          dial: { angleDeg: a, minDeg: 0, maxDeg: 60, displayVal: `${loadKg}kg`, subLabel: `低头 ${a}°`, warn: danger },
          callouts: [
            { id: 'suboccipitals', label: '枕下肌群代偿', valText: `${strainPct}%`, x: 755, y: 202, lx: 805, ly: 92, role: 'prime', intensity: inten },
            { id: 'levator-scapulae', label: '肩胛提肌死拉', valText: `${loadKg}kg`, x: 786, y: 290, lx: 815, ly: 225, role: 'prime', intensity: inten },
            { id: 'upper-trapezius', label: '上斜方肌过劳', valText: `${strainPct}%`, x: 645, y: 345, lx: 500, ly: 392, role: 'prime', intensity: inten },
            { id: 'scm', label: '胸锁乳突肌短缩', valText: '探颈主凶', x: 260 + earOffset * 0.25, y: 342, lx: 18, ly: 345, role: 'stretch', intensity: inten }
          ],
          dragAxis: 'x'
        });

        return {
          svg,
          phase: a < 15 ? '中立黄金力线：耳屏与肩峰垂直对齐，头颅重量经骨性椎体自然下传，颈肌几乎省力。' : (a < 40 ? '前引代偿期：重力力臂迅速拉长，枕下肌与上斜方肌被迫持续离心死拉防头下坠，易生紧张性头痛。' : '极度过载预警：C7–T1 交界处承受 >22 kg 惊人剪切力，机体被迫增生脂肪纤维垫形成“富贵包”！'),
          metrics: [
            { label: '颈椎实时负重', value: `${loadKg} kg`, tone: danger ? 'hot' : 'ok' },
            { label: '低头前倾角', value: `${a}°`, tone: danger ? 'warn' : 'info' },
            { label: '颈后肌过劳度', value: `${strainPct}%`, tone: 'hot' },
            { label: '深颈屈肌状态', value: a > 20 ? '失活休眠' : '良好托举', tone: a > 20 ? 'warn' : 'ok' }
          ],
          prime: [
            { id: 'upper-trapezius', name: '上斜方肌（持续离心死拉过劳！）' },
            { id: 'levator-scapulae', name: '肩胛提肌（颈肩转角酸痛）' },
            { id: 'suboccipitals', name: '枕下肌群（代偿仰头看屏）' }
          ],
          stabilizers: [
            { id: 'deep-neck-flexors', name: '深层颈屈肌（亟需收下巴唤醒）' },
            { id: 'mid-lower-trapezius', name: '中下斜方肌（需对抗圆肩）' }
          ],
          stretched: [
            { id: 'scm', name: '胸锁乳突肌（前侧短缩紧张）' },
            { id: 'pectoralis-minor', name: '胸小肌（含胸短缩拉歪肩胛）' },
            { id: 'splenius', name: '头夹肌与颈夹肌（拉长僵硬）' }
          ],
          biomechTip: '把手机举高 15 cm、电脑屏幕垫高与眼平齐，单这一个习惯就能把颈椎负荷从 27 kg 瞬间砍回 5–8 kg！配合「靠墙收下巴 + 球压胸小肌」治本。'
        };
      }
    },

    // ---------- 3. 深蹲下肢动力链（真实 Netter 下肢大腿与臀部实时屈膝下沉压缩 + 股四头/臀大肌暴红充血！）----------
    {
      id: 'squat_chain',
      icon: '🦵',
      name: '深蹲下肢动力链（真实解剖下沉 × 股四头/臀肌充血）',
      short: '深蹲力链',
      min: 0,
      max: 110,
      defaultVal: 72,
      unit: '°',
      dragHint: '观察真实 Netter 骨盆与双腿随深蹲深度实时屈膝下沉压缩、股四头肌与臀大肌同步充血膨胀发力！',
      compute(val) {
        const depth = clamp(val, 0, 110);
        const t = depth / 110;
        const quadLoad = Math.round(15 + t * 85);
        const gluteLoad = Math.round(10 + Math.pow(t, 1.15) * 90);
        const ankleDorsi = Math.round(t * 26);
        const img = './assets/images/rehab-muscles-hip-thigh.jpg';

        // 真实 Netter 骨盆与大腿下沉透视压缩 + 膝关节外展微开（还原正面/背面深蹲真实生物力学形变！）
        const dropY = t * 62;
        const sy = 1 - t * 0.24; // 大腿投影纵向折叠缩短
        const sx = 1 + t * 0.08; // 下蹲时大腿微外展、肌腹充血鼓宽！

        const spots = buildColorSpotDefsAndLayer(img, [
          { x: 165, y: 321, rx: 34, ry: 78, rot: 4, role: 'prime', intensity: quadLoad / 100 },
          { x: 360, y: 321, rx: 34, ry: 78, rot: -4, role: 'prime', intensity: quadLoad / 100 },
          { x: 205, y: 411, rx: 24, ry: 34, rot: 14, role: 'prime', intensity: quadLoad / 100 },
          { x: 660, y: 174, rx: 58, ry: 56, rot: -12, role: 'prime', intensity: gluteLoad / 100 },
          { x: 835, y: 101, rx: 38, ry: 28, rot: -8, role: 'stab', intensity: 0.45 + t * 0.55 },
          { x: 645, y: 332, rx: 28, ry: 68, rot: 6, role: 'stretch', intensity: 0.3 + t * 0.65 }
        ], 'sq');

        const defsExtra = `
          ${spots.defs}
          <!-- 小腿膝下稳固锚定层（对齐髌骨下缘 y=460） -->
          <mask id="sq_shin_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="446" width="1000" height="117" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <!-- 骨盆与大腿实时下沉折叠层（唯一整幅无缝变形，零重影！） -->
          <mask id="sq_thigh_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="0" width="1000" height="464" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <!-- 下段膝踝稳固踩地 -->
          <g mask="url(#sq_shin_mask)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
          </g>
        `;

        const movingLayersHtml = `
          <!-- 上段真实 Netter 骨盆＋双大腿以双膝 y=460 为枢轴无缝同步屈膝下沉压缩、充血鼓宽！ -->
          <g transform="translate(500, 460) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) translate(-500, -460)">
            <g mask="url(#sq_thigh_mask)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${spots.layers}
            </g>
          </g>
        `;

        const hipY = 460 - (460 - 174) * sy;
        const quadY = 460 - (460 - 321) * sy;
        const vectorsHtml = `
          <!-- 动态下蹲深度标尺箭头（肉眼直观看到重心上下起伏！） -->
          <line x1="496" y1="110" x2="496" y2="${(110 + dropY * 1.45).toFixed(1)}" stroke="#0f766e" stroke-width="3" stroke-dasharray="5 3"/>
          <circle cx="496" cy="${(110 + dropY * 1.45).toFixed(1)}" r="6" fill="#0f766e" stroke="#fff" stroke-width="2"/>
          ${buildFlowArc(155, quadY - 56, 145, quadY, 185, 428, 'prime', 1)}
          ${buildFlowArc(665, hipY - 30, 650, hipY + 35, 625, quadY + 40, 'prime', 1)}
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: `深蹲屈膝深度：${depth}°`,
          hudSub: `股四头 ${quadLoad}% · 臀大肌 ${gluteLoad}% · 需踝背屈 ${ankleDorsi}°`,
          hudWarn: ankleDorsi > 20 ? '💡 深度需 ≥20° 踝背屈，防止脚跟翘起或圆背！' : '',
          dial: { angleDeg: depth, minDeg: 0, maxDeg: 110, displayVal: `${depth}°`, subLabel: `臀发力 ${gluteLoad}%`, warn: false },
          callouts: [
            { id: 'rectus-femoris', label: '股四头肌发力', valText: `${quadLoad}%`, x: 155, y: quadY, lx: 12, ly: 292, role: 'prime', intensity: quadLoad / 100 },
            { id: 'vastus-medialis-obliquus', label: '股内侧斜肌 VMO', valText: '稳髌骨', x: 205, y: 404, lx: 430, ly: 435, role: 'prime', intensity: quadLoad / 100 },
            { id: 'gluteus-maximus', label: '臀大肌伸髋引擎', valText: `${gluteLoad}%`, x: 665, y: hipY, lx: 480, ly: 176, role: 'prime', intensity: gluteLoad / 100 },
            { id: 'gluteus-medius', label: '臀中肌防膝内扣', valText: '锁膝稳定', x: 840, y: 450 - (450 - 100) * sy, lx: 800, ly: 76, role: 'stab', intensity: 0.45 + t * 0.55 },
            { id: 'biceps-femoris', label: '腘绳肌拉长协同', valText: '后链稳膝', x: 625, y: quadY + 12, lx: 485, ly: 360, role: 'stretch', intensity: 0.3 + t * 0.65 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: depth < 25 ? '站立预备：足底三点稳踩（大趾球/小趾球/跟骨），呼气激活 360° 腹内压锁定中立脊柱。' : (depth < 75 ? '半蹲离心期：股四头肌与臀大肌协同离心减速，臀中肌外旋锁膝严防膝内扣！' : '平行深蹲底位：臀大肌拉长蓄力至顶峰，须有充足踝背屈（≥20°）否则必然脚跟翘起或腰椎“眨眼”圆背！'),
          metrics: [
            { label: '股四头肌募集', value: `${quadLoad}%`, tone: 'hot' },
            { label: '臀大肌伸髋力', value: `${gluteLoad}%`, tone: 'hot' },
            { label: '所需踝背屈角', value: `${ankleDorsi}°`, tone: ankleDorsi > 20 ? 'warn' : 'info' },
            { label: '重心力线位置', value: '足中稳固', tone: 'ok' }
          ],
          prime: [
            { id: 'rectus-femoris', name: '股四头肌（伸膝控降核心）' },
            { id: 'gluteus-maximus', name: '臀大肌（深度伸髋总引擎）' },
            { id: 'vastus-medialis-obliquus', name: '股内侧斜肌 VMO（稳髌骨）' }
          ],
          stabilizers: [
            { id: 'gluteus-medius', name: '臀中肌（锁股骨防动态膝内扣）' },
            { id: 'transversus-abdominis', name: '腹横肌 ＋ 多裂肌（核心防圆背）' },
            { id: 'plantar-intrinsics-fascia', name: '足底内在肌（三点抓地托足弓）' }
          ],
          stretched: [
            { id: 'soleus', name: '比目鱼肌（受限会卡死踝背屈）' },
            { id: 'hip-adductors', name: '髋内收肌群（深蹲底位协同伸髋）' }
          ],
          biomechTip: '深蹲膝盖能不能超过脚尖？现代生物力学早已辟谣：**只要脚跟稳贴地面、膝盖方向精准对准第 2–3 脚趾不内扣、且膝前无痛，正常腿长人群深蹲时膝盖自然微过脚尖反而能大幅卸载腰椎剪切力！**'
        };
      }
    },

    // ---------- 4. 弯腰护脊髋铰链（真实 Netter 脊柱竖脊肌躯干绕骨盆铰链真实前倾折叠！）----------
    {
      id: 'hip_hinge',
      icon: '🙇',
      name: '弯腰护脊（真实脊柱髋铰链前倾动画）',
      short: '弯腰护脊',
      min: 0,
      max: 85,
      defaultVal: 52,
      unit: '°',
      dragHint: '观察真实 Netter 脊柱与核心躯干在骨盆上方保持直背前倾折叠，对比直背 136% vs 弓腰 265% 危险腰压！',
      compute(val) {
        const a = clamp(val, 0, 85);
        const t = a / 85;
        const discGood = Math.round(100 + t * 55);
        const discBad = Math.round(100 + t * 165);
        const hamStretch = Math.round(15 + t * 85);
        const img = './assets/images/rehab-muscles-core-spine.jpg';

        const foldScaleY = 1 - t * 0.30; // 醒目逼真的上身直背前倾折叠透视压缩
        const leanDeg = t * 18; // 保持直背前倾倾斜动感

        const spots = buildColorSpotDefsAndLayer(img, [
          { x: 760, y: 174, rx: 30, ry: 74, rot: -4, role: 'prime', intensity: 0.35 + t * 0.65 }, // 竖脊肌
          { x: 770, y: 282, rx: 24, ry: 56, rot: 0, role: 'prime', intensity: 0.4 + t * 0.6 }, // 多裂肌
          { x: 645, y: 408, rx: 56, ry: 58, rot: -12, role: 'prime', intensity: 0.25 + t * 0.75 }, // 臀大肌
          { x: 365, y: 248, rx: 38, ry: 46, rot: 0, role: 'stab', intensity: 0.4 + t * 0.55 }, // 腹横肌
          { x: 840, y: 268, rx: 28, ry: 44, rot: -8, role: 'stretch', intensity: 0.3 + t * 0.5 } // 腰方肌
        ], 'hh');

        const defsExtra = `
          ${spots.defs}
          <mask id="hh_pelvis_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="352" width="1000" height="212" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <mask id="hh_trunk_l">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="0" width="496" height="374" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <mask id="hh_trunk_r">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="504" y="0" width="496" height="374" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <g mask="url(#hh_pelvis_mask)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
            ${spots.layers}
          </g>
        `;

        const movingLayersHtml = `
          <!-- 正面与背面躯干各自绕骨盆髋轴实时大幅直背折叠前倾（清晰直观，绝无僵直静态感！） -->
          <g transform="translate(260, 368) scale(${(1 + t * 0.05).toFixed(3)}, ${foldScaleY.toFixed(3)}) rotate(${(-leanDeg * 0.42).toFixed(1)}) translate(-260, -368)">
            <g mask="url(#hh_trunk_l)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${spots.layers}
            </g>
          </g>
          <g transform="translate(740, 368) scale(${(1 + t * 0.05).toFixed(3)}, ${foldScaleY.toFixed(3)}) rotate(${(leanDeg * 0.42).toFixed(1)}) translate(-740, -368)">
            <g mask="url(#hh_trunk_r)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${spots.layers}
            </g>
          </g>
        `;

        // 中央直背折叠角度直观动态脊柱标尺（让 0°→85° 前倾折页角一眼震撼看清！）
        const spPivX = 496, spPivY = 368;
        const spTopX = spPivX - Math.sin(deg2rad(a * 0.72)) * 126;
        const spTopY = spPivY - Math.cos(deg2rad(a * 0.72)) * 126;

        const vectorsHtml = `
          <!-- 中央动态直背脊柱折叠标尺（绿线始终三点一线零弯曲！） -->
          <line x1="${spPivX}" y1="${spPivY - 126}" x2="${spPivX}" y2="${spPivY}" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 4"/>
          <line x1="${spPivX}" y1="${spPivY}" x2="${spTopX.toFixed(1)}" y2="${spTopY.toFixed(1)}" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${spPivX}" cy="${spPivY}" r="6" fill="#059669" stroke="#fff" stroke-width="2"/>
          <circle cx="${spTopX.toFixed(1)}" cy="${spTopY.toFixed(1)}" r="5" fill="#10b981" stroke="#fff" stroke-width="1.8"/>
          <text x="${(spTopX - 6).toFixed(1)}" y="${(spTopY - 10).toFixed(1)}" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="900">直背 ${a}°</text>
          ${buildFlowArc(768, 160 + t * 65, 760, 275, 645, 408, 'prime', 1)}
          ${buildFlowArc(365, 255 + t * 42, 265, 272 + t * 38, 175, 258 + t * 42, 'stab', 1)}
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: `髋铰链前倾：${a}°`,
          hudSub: `✅ 直背腰压 ${discGood}%  vs  ❌ 若弓腰飙至 ${discBad}%`,
          hudWarn: t > 0.55 ? '🛡 头胸骶三点一线直背发力，腰椎剪切力腰斩！' : '',
          dial: { angleDeg: a, minDeg: 0, maxDeg: 85, displayVal: `${discGood}%`, subLabel: `对比弓腰${discBad}%`, warn: t > 0.72 },
          callouts: [
            { id: 'erector-spinae', label: '竖脊肌等长护背', valText: `${Math.round(30 + t * 70)}%`, x: 798, y: 185 + t * 38, lx: 805, ly: 105, role: 'prime', intensity: 0.35 + t * 0.65 },
            { id: 'lumbar-multifidus', label: '多裂肌逐节锁盘', valText: '抗剪切', x: 760, y: 282 + t * 18, lx: 810, ly: 245, role: 'prime', intensity: 0.4 + t * 0.6 },
            { id: 'gluteus-maximus', label: '臀大肌挺起引擎', valText: `${Math.round(20 + t * 80)}%`, x: 645, y: 408, lx: 495, ly: 432, role: 'prime', intensity: 0.25 + t * 0.75 },
            { id: 'transversus-abdominis', label: '腹横肌 360° 护腰', valText: '腹内压', x: 365, y: 248 + t * 26, lx: 465, ly: 225, role: 'stab', intensity: 0.4 + t * 0.55 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: '正确搬物铁律：以髋关节为折页向后推屁股、重物紧贴大腿前侧，让强壮的臀大肌与腘绳肌扛起负荷，腰椎仅做中立等长承托！',
          metrics: [
            { label: '直背髋铰链腰压', value: `${discGood}%`, tone: 'ok' },
            { label: '对比弓腰危险压', value: `${discBad}%`, tone: 'hot' },
            { label: '腘绳肌蓄能拉长', value: `${hamStretch}%`, tone: 'cool' },
            { label: '腰椎曲度状态', value: '三点一线中立', tone: 'info' }
          ],
          prime: [
            { id: 'gluteus-maximus', name: '臀大肌（发力挺起核心引擎）' },
            { id: 'biceps-femoris', name: '股二头肌（离心控倾+伸髋）' },
            { id: 'semitendinosus-semimembranosus', name: '半腱/半膜肌（协同伸髋）' }
          ],
          stabilizers: [
            { id: 'erector-spinae', name: '竖脊肌（等长拉直抗圆背）' },
            { id: 'lumbar-multifidus', name: '腰部多裂肌（逐节锁稳椎体）' },
            { id: 'latissimus-dorsi', name: '背阔肌（把重物夹紧身体）' }
          ],
          stretched: [
            { id: 'biceps-femoris', name: '腘绳肌后链（充分离心拉长）' },
            { id: 'gluteus-maximus', name: '臀大肌（折叠蓄能）' }
          ],
          biomechTip: '搬重物伤腰的头号元凶不是“重”，而是**“弯腰＋扭腰＋重物离身体太远”**！坚持头-胸-骶三点一线髋铰链，可将 L4/5、L5/S1 纤维环后侧剪切力直接腰斩！'
        };
      }
    },

    // ---------- 5. 正常步态周期（真实全身 Netter 正背面解剖双腿实时交替迈步摆动 + 5 时相肌肉接力充血！）----------
    {
      id: 'gait_cycle',
      icon: '🚶',
      name: '正常步态周期（真实全身双腿动态迈步动画）',
      short: '动态步态',
      min: 0,
      max: 100,
      defaultVal: 18,
      unit: '%',
      dragHint: '观察真实 Netter 全身正背面肌肉双腿交替摆动、骨盆自然微动，5 大步态时相发力肌实时接力充血！',
      compute(val) {
        const p = clamp(val, 0, 100);
        const rad = (p / 100) * Math.PI * 2;
        const rHip = Math.sin(rad + 0.9) * 26;
        const rKnee = Math.max(0, -Math.cos(rad - 0.5) * 52 + 12);
        const swingA = Math.sin(rad) * 14; // 真实腿部交替迈步摆角
        const bob = Math.abs(Math.sin(rad)) * 9; // 行走重心上下自然起伏
        const img = './assets/images/west-anatomy-musculoskeletal.jpg';

        let phaseName = '', phaseDesc = '', activePrime = [], activeStab = [], activeStretch = [], spotList = [], callouts = [];
        if (p < 12) {
          phaseName = '① 初次触地 & 承重反应（0–12%）';
          phaseDesc = '右脚跟刚落地刹那：胫骨前肌离心防拍脚，股四头肌微屈缓震，臀中肌强力启动锁骨盆！';
          activePrime = [{ id: 'tibialis-anterior', name: '胫骨前肌（离心防拍脚）' }, { id: 'rectus-femoris', name: '股四头肌（微屈吸震）' }];
          activeStab = [{ id: 'gluteus-medius', name: '臀中肌（锁住对侧骨盆不下坠）' }, { id: 'gluteus-maximus', name: '臀大肌（防躯干前冲）' }];
          activeStretch = [{ id: 'gastrocnemius', name: '小腿三头肌（准备承重拉长）' }];
          spotList = [
            { x: 293, y: 442, rx: 20, ry: 46, role: 'prime', intensity: 1 },
            { x: 296, y: 326, rx: 24, ry: 52, role: 'prime', intensity: 0.92 },
            { x: 645, y: 280, rx: 32, ry: 34, role: 'stab', intensity: 0.85 }
          ];
          callouts = [
            { id: 'tibialis-anterior', label: '胫骨前肌防拍脚', valText: '峰值', x: 293, y: 442, lx: 185, ly: 440, role: 'prime', intensity: 1 },
            { id: 'rectus-femoris', label: '股四头肌吸震', valText: '主动', x: 296, y: 326, lx: 185, ly: 326, role: 'prime', intensity: 0.92 },
            { id: 'gluteus-medius', label: '臀中肌锁骨盆', valText: '稳定', x: 645, y: 280, lx: 800, ly: 268, role: 'stab', intensity: 0.85 }
          ];
        } else if (p < 35) {
          phaseName = '② 支撑中期（12–35%）';
          phaseDesc = '单腿承重黄金期：臀中肌达全周期发力峰值稳住骨盆，比目鱼肌控制胫骨前移速度！';
          activePrime = [{ id: 'gluteus-medius', name: '臀中肌（单腿稳盆总司令）' }, { id: 'soleus', name: '比目鱼肌（控胫骨前倾）' }];
          activeStab = [{ id: 'tibialis-posterior', name: '胫骨后肌（托稳足弓不塌）' }, { id: 'transversus-abdominis', name: '腹横肌（躯干中立）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（随伸髋开始拉长）' }];
          spotList = [
            { x: 645, y: 262, rx: 34, ry: 30, role: 'prime', intensity: 1 },
            { x: 638, y: 444, rx: 22, ry: 42, role: 'prime', intensity: 0.92 },
            { x: 318, y: 204, rx: 24, ry: 38, role: 'stab', intensity: 0.78 }
          ];
          callouts = [
            { id: 'gluteus-medius', label: '臀中肌单腿稳盆', valText: '全周期峰值', x: 645, y: 262, lx: 800, ly: 240, role: 'prime', intensity: 1 },
            { id: 'soleus', label: '比目鱼肌控前倾', valText: '主力', x: 638, y: 444, lx: 800, ly: 422, role: 'prime', intensity: 0.92 },
            { id: 'transversus-abdominis', label: '腹横肌稳躯干', valText: '中立', x: 318, y: 204, lx: 185, ly: 215, role: 'stab', intensity: 0.78 }
          ];
        } else if (p < 62) {
          phaseName = '③ 支撑末期 & 蹬离推进（35–62%）';
          phaseDesc = '脚跟离地蹬地加速：腓肠肌与比目鱼肌爆发推进，足底绞盘机制锁紧足弓，髂腰肌拉满蓄势！';
          activePrime = [{ id: 'gastrocnemius', name: '腓肠肌（爆发蹬离地面）' }, { id: 'soleus', name: '比目鱼肌（强力跖屈推进）' }];
          activeStab = [{ id: 'plantar-intrinsics-fascia', name: '足底筋膜（大脚趾背伸锁足弓）' }, { id: 'gluteus-maximus', name: '臀大肌（完成髋伸展）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（伸髋拉满准备弹回）' }];
          spotList = [
            { x: 638, y: 430, rx: 26, ry: 48, role: 'prime', intensity: 1 },
            { x: 645, y: 280, rx: 32, ry: 34, role: 'stab', intensity: 0.8 },
            { x: 312, y: 276, rx: 24, ry: 34, role: 'stretch', intensity: 0.95 }
          ];
          callouts = [
            { id: 'gastrocnemius', label: '腓肠/比目鱼蹬地', valText: '推进 100%', x: 638, y: 430, lx: 800, ly: 410, role: 'prime', intensity: 1 },
            { id: 'gluteus-maximus', label: '臀大肌终末伸髋', valText: '协同', x: 645, y: 280, lx: 800, ly: 268, role: 'stab', intensity: 0.8 },
            { id: 'iliopsoas', label: '髂腰肌拉满蓄势', valText: '弹性回弹', x: 312, y: 276, lx: 185, ly: 280, role: 'stretch', intensity: 0.95 }
          ];
        } else if (p < 85) {
          phaseName = '④ 摆动初/中期（62–85%）';
          phaseDesc = '右腿离地向前摆动：髂腰肌屈髋提腿、胫骨前肌背屈勾脚防脚尖扫地拖行！';
          activePrime = [{ id: 'iliopsoas', name: '髂腰肌（核心屈髋提腿）' }, { id: 'tibialis-anterior', name: '胫骨前肌（勾脚尖防垂足拖地）' }];
          activeStab = [{ id: 'rectus-abdominis', name: '腹肌群（锚定骨盆防前倾）' }];
          activeStretch = [{ id: 'gluteus-maximus', name: '臀大肌（摆动前屈拉长）' }];
          spotList = [
            { x: 312, y: 276, rx: 26, ry: 36, role: 'prime', intensity: 1 },
            { x: 293, y: 442, rx: 20, ry: 46, role: 'prime', intensity: 0.92 },
            { x: 645, y: 280, rx: 32, ry: 34, role: 'stretch', intensity: 0.72 }
          ];
          callouts = [
            { id: 'iliopsoas', label: '髂腰肌屈髋提腿', valText: '主力摆腿', x: 312, y: 276, lx: 185, ly: 276, role: 'prime', intensity: 1 },
            { id: 'tibialis-anterior', label: '胫前肌勾脚防拖地', valText: '防垂足', x: 293, y: 442, lx: 185, ly: 438, role: 'prime', intensity: 0.92 },
            { id: 'gluteus-maximus', label: '臀大肌被动拉长', valText: '放松', x: 645, y: 280, lx: 800, ly: 280, role: 'stretch', intensity: 0.72 }
          ];
        } else {
          phaseName = '⑤ 摆动末期减速（85–100%）';
          phaseDesc = '脚跟即将再次着地：腘绳肌强力离心刹车减速防膝过伸，股四头肌准备伸膝触地！';
          activePrime = [{ id: 'biceps-femoris', name: '腘绳肌（离心急刹车防拉伤）' }, { id: 'tibialis-anterior', name: '胫骨前肌（保持足跟先落地）' }];
          activeStab = [{ id: 'gluteus-maximus', name: '臀大肌（预激活准备承重）' }];
          activeStretch = [{ id: 'biceps-femoris', name: '腘绳肌（全步态最大拉伸位！）' }];
          spotList = [
            { x: 644, y: 352, rx: 28, ry: 58, role: 'prime', intensity: 1 },
            { x: 293, y: 442, rx: 20, ry: 46, role: 'prime', intensity: 0.85 }
          ];
          callouts = [
            { id: 'biceps-femoris', label: '腘绳肌离心急刹车', valText: '高发拉伤点', x: 644, y: 352, lx: 800, ly: 345, role: 'prime', intensity: 1 },
            { id: 'tibialis-anterior', label: '胫前肌准备足跟落地', valText: '勾脚', x: 293, y: 442, lx: 185, ly: 438, role: 'prime', intensity: 0.85 }
          ];
        }

        const sp = buildColorSpotDefsAndLayer(img, spotList, 'gt');
        const defsExtra = `
          ${sp.defs}
          <!-- 上身遮罩：手臂外侧向下留足至 y=365 绝不切手掌，双腿内侧止于髋关节线 y=290 -->
          <mask id="gt_upper_m">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <path d="M0,0 L1000,0 L1000,365 L732,365 L732,286 L606,286 L606,365 L386,365 L386,286 L268,286 L268,365 L0,365 Z" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <mask id="gt_lleg_f"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="266" y="274" width="60" height="288" fill="#fff" filter="url(#ln_feather)"/></mask>
          <mask id="gt_rleg_f"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="326" y="274" width="62" height="288" fill="#fff" filter="url(#ln_feather)"/></mask>
          <mask id="gt_lleg_b"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="606" y="274" width="62" height="288" fill="#fff" filter="url(#ln_feather)"/></mask>
          <mask id="gt_rleg_b"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="668" y="274" width="64" height="288" fill="#fff" filter="url(#ln_feather)"/></mask>
        `;

        const movingLayersHtml = `
          <!-- 上身随行走节奏自然起伏 + 四条写实 Netter 腿部分层绕髋枢轴真实交替迈步 -->
          <g transform="translate(0, ${(-bob).toFixed(1)})">
            <g mask="url(#gt_upper_m)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${sp.layers}
            </g>
            <!-- 正面左/右腿交替真实迈步摆动 -->
            <g transform="rotate(${swingA.toFixed(1)}, 300, 282) translate(0, ${(Math.max(0, swingA) * -1.2).toFixed(1)})">
              <g mask="url(#gt_lleg_f)"><image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>${sp.layers}</g>
            </g>
            <g transform="rotate(${(-swingA).toFixed(1)}, 355, 282) translate(0, ${(Math.max(0, -swingA) * -1.2).toFixed(1)})">
              <g mask="url(#gt_rleg_f)"><image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>${sp.layers}</g>
            </g>
            <!-- 背面左/右腿同步交替真实迈步 -->
            <g transform="rotate(${(-swingA).toFixed(1)}, 640, 282) translate(0, ${(Math.max(0, -swingA) * -1.2).toFixed(1)})">
              <g mask="url(#gt_lleg_b)"><image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>${sp.layers}</g>
            </g>
            <g transform="rotate(${swingA.toFixed(1)}, 696, 282) translate(0, ${(Math.max(0, swingA) * -1.2).toFixed(1)})">
              <g mask="url(#gt_rleg_b)"><image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>${sp.layers}</g>
            </g>
          </g>
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          movingLayersHtml,
          hudTitle: `步态进度：${p}%（${p < 62 ? '支撑相 60%' : '摆动相 40%'}）`,
          hudSub: phaseName,
          dial: { angleDeg: p, minDeg: 0, maxDeg: 100, displayVal: `${p}%`, subLabel: p < 62 ? '支撑承重' : '离地摆动', warn: false },
          callouts,
          dragAxis: 'x'
        });

        return {
          svg,
          phase: `${phaseName}：${phaseDesc}`,
          metrics: [
            { label: '当前周期进度', value: `${p}%`, tone: 'info' },
            { label: '所处大时相', value: p < 62 ? '支撑承重相' : '离地摆动相', tone: p < 62 ? 'ok' : 'warn' },
            { label: '右髋屈伸角', value: `${Math.round(rHip)}°`, tone: 'hot' },
            { label: '右膝屈曲角', value: `${Math.round(rKnee)}°`, tone: 'cool' }
          ],
          prime: activePrime,
          stabilizers: activeStab,
          stretched: activeStretch,
          biomechTip: '走路看病一眼定因：单腿支撑期对侧骨盆下坠 = **臀中肌无力（摆臀步态）**；摆动期脚尖拖地被迫高抬膝 = **胫前肌/腓总神经受损（跨阈垂足步态）**！'
        };
      }
    },

    // ---------- 6. 屈肘弯举（真实 Netter 前臂绕肘关节真实抬起弯曲 0°→115° + 真实肱二头肌膨胀充血 × 背面肱三头肌蓝拉长！）----------
    {
      id: 'elbow_curl',
      icon: '💪',
      name: '屈肘弯举（真实前臂弯曲 × 肱二鼓起 × 肱三拉长）',
      short: '屈肘拮抗',
      min: 0,
      max: 135,
      defaultVal: 88,
      unit: '°',
      dragHint: '观察真实 Netter 肌肉前臂绕肘关节丝滑向上弯曲，真实肱二头肌实时充血鼓起、右侧背面肱三头同步拉长！',
      compute(val) {
        const a = clamp(val, 0, 135);
        const t = a / 135;
        const torquePct = Math.round(Math.sin(deg2rad(a)) * 100);
        const isPeak = a >= 75 && a <= 105;
        const img = './assets/images/rehab-muscles-arm-forearm.jpg';

        const elX = 225, elY = 256; // 左侧真实前臂肘关节铰链点（实测网格精准坐标）
        const bendRot = -(a * 0.72); // 逆时针旋转：前臂自然向内上方弯向胸肩方向！
        const bulgeX = 1 + t * 0.14; // 肱二头肌收缩真实横扩微膨胀！

        // 计算旋转后前臂肱桡肌的实际屏幕坐标，让引线精准钉在动起来的前臂肌肉上！
        const rRad = deg2rad(bendRot);
        const brDx = 198 - elX, brDy = 304 - elY;
        const brPinX = elX + brDx * Math.cos(rRad) - brDy * Math.sin(rRad);
        const brPinY = elY + brDx * Math.sin(rRad) + brDy * Math.cos(rRad);

        const upperSpots = buildColorSpotDefsAndLayer(img, [
          { x: 230, y: 180, rx: 28, ry: 58, rot: 10, role: 'prime', intensity: clamp(0.25 + torquePct / 120, 0.25, 1) }, // 肱二头肌
          { x: 246, y: 232, rx: 24, ry: 38, rot: 10, role: 'prime', intensity: 0.3 + t * 0.7 }, // 肱肌
          { x: 480, y: 174, rx: 28, ry: 62, rot: -4, role: 'stretch', intensity: 0.25 + t * 0.75 } // 背面肱三头肌
        ], 'ecu');

        const foreSpots = buildColorSpotDefsAndLayer(img, [
          { x: 196, y: 298, rx: 22, ry: 48, rot: 14, role: 'stab', intensity: 0.5 + t * 0.4 }, // 肱桡肌
          { x: 218, y: 326, rx: 22, ry: 50, rot: 16, role: 'stab', intensity: 0.55 } // 屈腕肌
        ], 'ecf');

        const defsExtra = `
          ${upperSpots.defs}
          ${foreSpots.defs}
          <!-- 上臂＋背面图底座：严格只保留 x=0..625（彻底消灭右侧第三条神经手臂残手！），肘窝圆弧平滑过渡 -->
          <mask id="ec_upper_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <rect x="0" y="0" width="625" height="562.5" fill="#fff"/>
            <path d="M80,264 Q225,286 266,264 L268,562.5 L80,562.5 Z" fill="#000" filter="url(#ln_feather)"/>
          </mask>
          <!-- 紧贴前臂与手掌轮廓精准羽化抠图（肘顶以肘心为圆心圆润铰接，无任何方框白边、无阶梯断层！） -->
          <mask id="ec_fore_mask">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <path d="M196,246 A32,32 0 0 1 256,246 L254,316 L220,418 L208,542 L106,542 L116,422 L168,318 Z" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
          <!-- 真实肱二头肌肌腹膨胀微变层 -->
          <mask id="ec_biceps_bulge">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <ellipse cx="230" cy="180" rx="34" ry="64" transform="rotate(10 230 180)" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <g mask="url(#ec_upper_mask)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
            ${upperSpots.layers}
          </g>
        `;

        const movingLayersHtml = `
          <!-- 真实 Netter 肱二头肌随角度肉眼可见膨胀充血鼓起！ -->
          <g transform="translate(230, 180) scale(${bulgeX.toFixed(3)}, ${(1 - t * 0.06).toFixed(3)}) translate(-230, -180)">
            <g mask="url(#ec_biceps_bulge)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${upperSpots.layers}
            </g>
          </g>
          <!-- 真实 Netter 前臂与手掌绕肘关节圆润无断层弯曲抬起！ -->
          <g transform="rotate(${bendRot.toFixed(1)}, ${elX}, ${elY})">
            <g mask="url(#ec_fore_mask)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${foreSpots.layers}
            </g>
          </g>
        `;

        const vectorsHtml = `
          ${buildFlowArc(238, 128, 228, 182, 224, 244, 'prime', 1)}
          ${buildFlowArc(480, 120, 482, 178, 484, 248, 'stretch', 1)}
          <circle cx="${elX}" cy="${elY}" r="5.5" fill="#0f766e" stroke="#fff" stroke-width="2"/>
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, 690, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: `屈肘角度：${a}° · 阻力力矩 ${torquePct}%`,
          hudSub: isPeak ? '🔥 90° 峰值力矩区：肱二头肌张力达 100%！' : '神经交互抑制：二头鼓起时三头同步拉长',
          dial: { angleDeg: a, minDeg: 0, maxDeg: 135, displayVal: `${torquePct}%`, subLabel: `屈肘 ${a}°`, warn: isPeak },
          callouts: [
            { id: 'biceps-brachii', label: '肱二头肌收缩鼓起', valText: `${torquePct}%`, x: 230, y: 180, lx: 10, ly: 170, role: 'prime', intensity: clamp(0.25 + torquePct / 120, 0.25, 1) },
            { id: 'brachialis-coracobrachialis', label: '肱肌纯屈肘', valText: `${Math.round(30 + t * 70)}%`, x: 246, y: 232, lx: 315, ly: 220, role: 'prime', intensity: 0.3 + t * 0.7 },
            { id: 'brachioradialis', label: '肱桡肌协同', valText: '稳肘', x: brPinX, y: brPinY, lx: 10, ly: 345, role: 'stab', intensity: 0.5 + t * 0.4 },
            { id: 'triceps-brachii', label: '肱三头肌拮抗拉长', valText: `${Math.round(t * 100)}%`, x: 480, y: 174, lx: 540, ly: 168, role: 'stretch', intensity: 0.25 + t * 0.75 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: a < 30 ? '低角伸直位：肱二头肌处于拉长位、重力力臂最小；肱肌与肱桡肌协助启动屈肘。' : (isPeak ? '90° 峰值力矩区：前臂水平与重力线垂直，肱二头肌承受 100% 最大机械张力！' : '顶峰收缩位：肱二头肌缩短鼓起至极限，脊髓同步向拮抗肌肱三头肌发送抑制信号使其放松！'),
          metrics: [
            { label: '屈肘角度', value: `${a}°`, tone: 'info' },
            { label: '实时阻力力矩', value: `${torquePct}%`, tone: torquePct >= 85 ? 'hot' : 'ok' },
            { label: '肱二头肌状态', value: a > 60 ? '向心缩短鼓起' : '拉长蓄力', tone: 'hot' },
            { label: '肱三头肌状态', value: '交互抑制拉长', tone: 'cool' }
          ],
          prime: [
            { id: 'biceps-brachii', name: '肱二头肌（掌心朝上主力屈肘+旋后）' },
            { id: 'brachialis-coracobrachialis', name: '肱肌（纯屈肘无视前臂旋转）' }
          ],
          stabilizers: [
            { id: 'brachioradialis', name: '肱桡肌（中立握法主力协同）' },
            { id: 'wrist-flexors', name: '前臂屈腕肌群（锁稳手腕不折腕）' },
            { id: 'deltoid', name: '三角肌前束 & 肩袖（稳住肩头不借力）' }
          ],
          stretched: [
            { id: 'triceps-brachii', name: '肱三头肌（经典拮抗肌同步拉长）' }
          ],
          biomechTip: '神经系统「交互抑制（Reciprocal Inhibition）」的经典范本：中枢命令肱二头肌收缩时，会经脊髓抑制性中间神经元自动关低肱三头肌张力——这也是 MET 手法用来松解顽固紧缩肌的底层原理！'
        };
      }
    },

    // ---------- 7. 躯干螺旋旋转（真实 Netter 胸廓腹壁相对稳固骨盆实时左右拧转 + 对角螺旋链红蓝切换！）----------
    {
      id: 'trunk_rot',
      icon: '🔄',
      name: '躯干螺旋旋转（真实胸廓扭转 × 对角斜肌动画）',
      short: '螺旋旋转',
      min: -45,
      max: 45,
      defaultVal: 32,
      unit: '°',
      dragHint: '观察真实 Netter 胸廓与腹斜肌在稳固骨盆上方实时左右扭转，对角螺旋链沿肌纤维充血发力！',
      compute(val) {
        const a = clamp(val, -45, 45);
        const absA = Math.abs(a);
        const dirRight = a >= 0;
        const diagPct = Math.round((absA / 45) * 100);
        const inten = clamp(0.2 + (absA / 45) * 0.8, 0.2, 1);
        const img = './assets/images/rehab-muscles-core-spine.jpg';

        const twistShift = (a / 45) * 28;
        const twistSkew = -(a / 45) * 14;
        const twistScaleX = 1 - (absA / 45) * 0.08;

        const spots = buildColorSpotDefsAndLayer(img, [
          { x: 145, y: 248, rx: 34, ry: 64, rot: 16, role: dirRight ? 'prime' : 'stretch', intensity: inten }, // 左侧腹外斜肌
          { x: 165, y: 318, rx: 30, ry: 48, rot: -18, role: dirRight ? 'prime' : 'stretch', intensity: inten * 0.9 },
          { x: 365, y: 248, rx: 38, ry: 46, rot: 0, role: 'stab', intensity: 0.78 }, // 腹横肌
          { x: 760, y: 282, rx: 24, ry: 56, rot: 0, role: 'stab', intensity: 0.75 }, // 多裂肌
          { x: 825, y: 268, rx: 28, ry: 44, rot: -8, role: dirRight ? 'stretch' : 'prime', intensity: inten }, // 腰方肌
          { x: 645, y: 408, rx: 54, ry: 56, rot: -12, role: 'prime', intensity: inten * 0.85 } // 臀大肌
        ], 'tr');

        const defsExtra = `
          ${spots.defs}
          <mask id="tr_pelvis_m"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="0" y="348" width="1000" height="215" fill="#fff" filter="url(#ln_feather)"/></mask>
          <!-- 严格不重叠的左右双躯干上段遮罩（正面与背面独立反向拧转，彻底零重影！） -->
          <mask id="tr_upper_l"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="0" y="0" width="496" height="368" fill="#fff" filter="url(#ln_feather)"/></mask>
          <mask id="tr_upper_r"><rect x="0" y="0" width="1000" height="562.5" fill="#000"/><rect x="504" y="0" width="496" height="368" fill="#fff" filter="url(#ln_feather)"/></mask>
        `;

        const baseHtml = `
          <g mask="url(#tr_pelvis_m)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
            ${spots.layers}
          </g>
        `;

        const movingLayersHtml = `
          <!-- 正面胸廓与腹斜肌相对骨盆实时 3D 透视左右扭转 -->
          <g transform="translate(260, 355) skewX(${twistSkew.toFixed(1)}) scale(${twistScaleX.toFixed(3)}, 1) translate(${(-260 + twistShift * 0.35).toFixed(1)}, -355)">
            <g mask="url(#tr_upper_l)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${spots.layers}
            </g>
          </g>
          <!-- 背面胸廓与脊柱同步反向镜像扭转 -->
          <g transform="translate(740, 355) skewX(${(-twistSkew * 0.85).toFixed(1)}) scale(${twistScaleX.toFixed(3)}, 1) translate(${(-740 - twistShift * 0.35).toFixed(1)}, -355)">
            <g mask="url(#tr_upper_r)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${spots.layers}
            </g>
          </g>
        `;

        const vectorsHtml = dirRight
          ? buildFlowArc(148 + twistShift, 195, 255 + twistShift * 0.4, 275, 342, 345, 'prime', 1) +
            buildFlowArc(348 + twistShift, 195, 255 + twistShift * 0.4, 275, 162, 345, 'stretch', 1)
          : buildFlowArc(348 + twistShift, 195, 255 + twistShift * 0.4, 275, 162, 345, 'prime', 1) +
            buildFlowArc(148 + twistShift, 195, 255 + twistShift * 0.4, 275, 342, 345, 'stretch', 1);

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: a === 0 ? '躯干中立：0°' : (dirRight ? `躯干向右旋转：+${a}°` : `躯干向左旋转：${a}°`),
          hudSub: `螺旋链发力比 ${diagPct}% · 胸椎供 ~80% 旋转，腰椎抗旋护盘`,
          dial: { angleDeg: a, minDeg: -45, maxDeg: 45, displayVal: `${a > 0 ? '+' : ''}${a}°`, subLabel: dirRight ? '右旋螺旋链' : '左旋螺旋链', warn: absA >= 38 },
          callouts: [
            { id: 'external-oblique', label: `${dirRight ? '左' : '右'}腹外斜肌拉旋`, valText: `${diagPct}%`, x: 145 + twistShift * 0.5, y: 248, lx: 12, ly: 242, role: dirRight ? 'prime' : 'stretch', intensity: inten },
            { id: 'transversus-abdominis', label: '腹横肌深层抗旋', valText: '护腰椎', x: 365 + twistShift * 0.5, y: 248, lx: 472, ly: 235, role: 'stab', intensity: 0.78 },
            { id: 'quadratus-lumborum', label: '对侧腰方肌制动', valText: `${diagPct}%`, x: 825, y: 268, lx: 805, ly: 148, role: dirRight ? 'stretch' : 'prime', intensity: inten },
            { id: 'gluteus-maximus', label: '臀大肌后链传力', valText: '爆发引擎', x: 645, y: 408, lx: 495, ly: 432, role: 'prime', intensity: inten * 0.85 }
          ],
          dragAxis: 'x'
        });

        return {
          svg,
          phase: a === 0 ? '中立静止位：左右腹斜肌与螺旋链张力对称。' : (dirRight ? `向右旋转（+${a}°）：左侧腹外斜肌 ＋ 右侧腹内斜肌沿斜向拉索协同收紧，把髋臀爆发力传至上身！` : `向左旋转（${a}°）：右侧腹外斜肌 ＋ 左侧腹内斜肌交叉收紧，对侧螺旋链离心制动防扭伤！`),
          metrics: [
            { label: '当前旋转方向', value: a === 0 ? '中立' : (dirRight ? `右旋 +${a}°` : `左旋 ${a}°`), tone: 'info' },
            { label: '螺旋链发力比', value: `${diagPct}%`, tone: 'hot' },
            { label: '旋转核心枢纽', value: '胸椎 T1–T12', tone: 'ok' },
            { label: '腰椎防扭原则', value: '抗旋保护', tone: 'warn' }
          ],
          prime: [
            { id: 'external-oblique', name: `${dirRight ? '左侧' : '右侧'}腹外斜肌（对侧拉旋主力）` },
            { id: 'internal-oblique', name: `${dirRight ? '右侧' : '左侧'}腹内斜肌（同侧协同旋转）` },
            { id: 'gluteus-maximus', name: '臀大肌（经胸腰筋膜驱动旋转力量）' }
          ],
          stabilizers: [
            { id: 'transversus-abdominis', name: '腹横肌（束腰护腰椎防剪切）' },
            { id: 'lumbar-multifidus', name: '腰部多裂肌（稳住腰椎小关节）' }
          ],
          stretched: [
            { id: 'quadratus-lumborum', name: '对侧腰方肌与反向腹斜肌（离心制动）' },
            { id: 'latissimus-dorsi', name: '胸腰筋膜后功能链（弹性蓄能）' }
          ],
          biomechTip: '高尔夫、羽毛球、网球为何极易拧伤腰？因为**腰椎小关节面解剖决定它天生几乎不能大幅旋转（全腰仅约 13°）**！把胸椎灵活度打开（胸椎翻书），腰才不会被强行扭断！'
        };
      }
    },

    // ---------- 8. 勾脚踮脚（真实 Netter 侧面足踝纵弓整块脚掌绕距骨枢纽实时勾起/踮起 + 小腿前后肌瞬间红蓝互换！）----------
    {
      id: 'ankle_arch',
      icon: '🦶',
      name: '勾脚踮脚（真实足踝上下摆动 × 足弓绞盘动画）',
      short: '足踝足弓',
      min: -20,
      max: 45,
      defaultVal: 26,
      unit: '°',
      dragHint: '观察右上真实 Netter 足踝脚掌绕距骨轴真实勾起与踮起，左侧小腿前/后肌瞬间红蓝充血互换！',
      compute(val) {
        const a = clamp(val, -20, 45);
        const isPlantar = a >= 0;
        const pct = isPlantar ? Math.round((a / 45) * 100) : Math.round((Math.abs(a) / 20) * 100);
        const inten = clamp(0.25 + (pct / 100) * 0.75, 0.25, 1);
        const img = './assets/images/rehab-muscles-leg-foot.jpg';

        const talX = 740, talY = 177; // 右上足内侧纵弓图的真实距骨踝关节枢纽（实测网格精准坐标）
        const footRot = isPlantar ? (a * 0.48) : (a * 0.65); // 正=顺时针下踩踮脚跖屈，负=逆时针上勾背屈！

        const legSpots = buildColorSpotDefsAndLayer(img, [
          { x: 170, y: 248, rx: 22, ry: 64, rot: 4, role: isPlantar ? 'stretch' : 'prime', intensity: inten }, // 胫骨前肌
          { x: 470, y: 208, rx: 28, ry: 60, rot: 4, role: isPlantar ? 'prime' : 'stretch', intensity: inten }, // 腓肠肌
          { x: 520, y: 264, rx: 26, ry: 54, rot: -4, role: isPlantar ? 'prime' : 'stretch', intensity: inten }, // 比目鱼肌
          { x: 785, y: 405, rx: 64, ry: 30, rot: -4, role: 'stab', intensity: inten } // 右下足底筋膜
        ], 'akl');

        const footSpots = buildColorSpotDefsAndLayer(img, [
          { x: 745, y: 194, rx: 40, ry: 22, rot: 18, role: isPlantar ? 'prime' : 'stab', intensity: inten }, // 胫骨后肌悬吊纵弓
          { x: 820, y: 230, rx: 68, ry: 18, rot: 4, role: 'stab', intensity: inten } // 足底纵弓绞盘
        ], 'akf');

        const defsExtra = `
          ${legSpots.defs}
          ${footSpots.defs}
          <!-- 静态底座：保留左/中小腿 + 右下足底 + 右上脚踝上方胫骨，擦除右上脚掌（交由动态旋转层！） -->
          <mask id="ak_base_m">
            <rect x="0" y="0" width="1000" height="562.5" fill="#fff"/>
            <path d="M645,172 L975,172 L975,282 L645,282 Z" fill="#000" filter="url(#ln_feather)"/>
          </mask>
          <!-- 羽化抠出右上真实 Netter 脚掌与足弓（绕距骨轴实时勾脚/踮脚！） -->
          <mask id="ak_foot_m">
            <rect x="0" y="0" width="1000" height="562.5" fill="#000"/>
            <path d="M650,166 L975,166 L975,278 L650,278 Z" fill="#fff" filter="url(#ln_feather)"/>
          </mask>
        `;

        const baseHtml = `
          <g mask="url(#ak_base_m)">
            <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
            ${legSpots.layers}
          </g>
        `;

        const movingLayersHtml = `
          <!-- 右上真实 Netter 侧面足踝整块脚掌绕距骨轴实时勾脚/踮脚旋转！ -->
          <g transform="rotate(${footRot.toFixed(1)}, ${talX}, ${talY})">
            <g mask="url(#ak_foot_m)">
              <image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet" filter="url(#ln_gray)"/>
              ${footSpots.layers}
            </g>
          </g>
        `;

        const vectorsHtml = `
          ${buildFlowArc(180, 185, 174, 248, 184, 330, isPlantar ? 'stretch' : 'prime', 1)}
          ${buildFlowArc(495, 155, 504, 235, 496, 360, isPlantar ? 'prime' : 'stretch', 1)}
          <circle cx="${talX}" cy="${talY}" r="5.5" fill="#0f766e" stroke="#fff" stroke-width="2"/>
        `;

        const svg = renderLiveNetterStage({
          vb: [0, 0, W, H],
          defsExtra,
          baseHtml,
          movingLayersHtml,
          vectorsHtml,
          hudTitle: isPlantar ? `踮脚跖屈：+${a}°` : `勾脚背屈：${a}°`,
          hudSub: isPlantar ? '距骨前滑 · 小腿三头+胫后肌收紧拉高足弓' : '距骨后滑（凹凸定律）· 胫前肌拉起足背',
          dial: { angleDeg: a, minDeg: -20, maxDeg: 45, displayVal: `${a > 0 ? '+' : ''}${a}°`, subLabel: isPlantar ? '踮脚推进' : '勾脚背屈', warn: false },
          callouts: [
            { id: 'tibialis-anterior', label: '胫骨前肌', valText: isPlantar ? '放松拉长' : `勾脚 ${pct}%`, x: 170, y: 248, lx: 252, ly: 296, role: isPlantar ? 'stretch' : 'prime', intensity: inten },
            { id: 'gastrocnemius', label: '腓肠/比目鱼肌', valText: isPlantar ? `蹬地 ${pct}%` : '深度牵伸', x: 470, y: 208, lx: 392, ly: 118, role: isPlantar ? 'prime' : 'stretch', intensity: inten },
            { id: 'tibialis-posterior', label: '胫骨后肌托足弓', valText: isPlantar ? '拉高纵弓' : '稳踝', x: talX + 12, y: talY + 14, lx: 645, ly: 80, role: isPlantar ? 'prime' : 'stab', intensity: inten },
            { id: 'plantar-intrinsics-fascia', label: '足底筋膜绞盘', valText: isPlantar ? '锁紧拱起' : '牵伸', x: 785, y: 405, lx: 620, ly: 500, role: 'stab', intensity: inten }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: isPlantar ? `踮脚推进（+${a}°）：腓肠肌、比目鱼肌与胫骨后肌强力收缩，跟骨内翻锁紧跗中关节、足弓变高变刚硬！` : `勾脚背屈（${a}°）：胫骨前肌与趾长伸肌主动发力，同时拉长跟腱与比目鱼肌；距骨向后滑动腾出踝穴空间！`,
          metrics: [
            { label: '当前踝关节角', value: `${a > 0 ? '+' : ''}${a}°`, tone: 'info' },
            { label: '主力发力肌', value: isPlantar ? '小腿三头/胫后' : '胫骨前肌', tone: 'hot' },
            { label: '距骨微观滑动', value: isPlantar ? '向前滑动' : '向后滑动', tone: 'ok' },
            { label: '足底筋膜张力', value: isPlantar ? '绞盘锁紧拱起' : '温和牵伸', tone: 'warn' }
          ],
          prime: isPlantar
            ? [{ id: 'gastrocnemius', name: '腓肠肌（直膝提踵主力）' }, { id: 'soleus', name: '比目鱼肌（屈膝提踵耐力核心）' }, { id: 'tibialis-posterior', name: '胫骨后肌（悬吊拉高内侧足弓）' }]
            : [{ id: 'tibialis-anterior', name: '胫骨前肌（背屈内翻主力）' }, { id: 'extensor-digitorum-hallucis-longus', name: '趾长/拇长伸肌（协同勾脚）' }],
          stabilizers: [
            { id: 'fibularis-longus-brevis', name: '腓骨长短肌（外侧拉索防内翻崴脚）' },
            { id: 'plantar-intrinsics-fascia', name: '足底内在肌（短足拱桥微调）' }
          ],
          stretched: isPlantar
            ? [{ id: 'tibialis-anterior', name: '胫骨前肌（被拉长放松）' }]
            : [{ id: 'soleus', name: '比目鱼肌与跟腱（深度牵伸）' }, { id: 'gastrocnemius', name: '腓肠肌（直膝背屈拉满）' }],
          biomechTip: '崴脚后为何深蹲脚踝总像“前面顶死卡住”？因为距骨背屈时须按凹凸定律**向后滑动**，韧带伤后滑不动就会在踝前撞击！先做弹力带后拉距骨松动 + 台阶离心提踵即可彻底解锁。'
        };
      }
    }
  ];

  // ===================== 三、206 块骨骼 × 侧面重力铅垂线 × 脊柱椎间盘高清写实标注图 =====================
  function renderSkeleton206VisualHtml() {
    const bonePins = [
      { label: '颅骨（29块）', px: 34.5, py: 9.0, side: 'L', ly: 9.5, col: '#0284c7' },
      { label: '锁骨与肩带（4块）', px: 38.0, py: 21.5, side: 'L', ly: 21.5, col: '#0f766e' },
      { label: '胸廓：胸骨1+肋骨24', px: 36.2, py: 29.0, side: 'L', ly: 32.5, col: '#0284c7' },
      { label: '上肢自由骨（60块）', px: 40.5, py: 36.5, side: 'L', ly: 43.5, col: '#0f766e' },
      { label: '骨盆髋骨（2块）', px: 37.5, py: 49.0, side: 'L', ly: 55.5, col: '#0f766e' },
      { label: '股骨与髌骨', px: 37.0, py: 61.5, side: 'L', ly: 67.5, col: '#0f766e' },
      { label: '胫腓骨与足骨（56块）', px: 36.2, py: 77.5, side: 'L', ly: 80.5, col: '#0f766e' },
      { label: '颈椎 C1–C7（7块）', px: 67.5, py: 17.5, side: 'R', ly: 13.5, col: '#0284c7' },
      { label: '肩胛骨（2块）', px: 71.5, py: 25.0, side: 'R', ly: 25.5, col: '#0f766e' },
      { label: '胸椎 T1–T12（12块）', px: 67.5, py: 29.5, side: 'R', ly: 37.5, col: '#0284c7' },
      { label: '腰椎 L1–L5（5块）', px: 67.8, py: 40.5, side: 'R', ly: 49.5, col: '#d97706' },
      { label: '骶骨1 ＋ 尾骨1', px: 68.0, py: 49.5, side: 'R', ly: 61.5, col: '#7c3aed' },
      { label: '全身约 639 块骨骼肌', px: 64.2, py: 62.0, side: 'R', ly: 75.5, col: '#dc2626' }
    ];

    const boneSvgPins = bonePins.map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const ly = (p.ly / 100) * H;
      const isLeft = p.side === 'L';
      const boxW = Math.max(122, p.label.length * 12.2 + 18);
      const boxX = isLeft ? 10 : (W - boxW - 10);
      const lineEndX = isLeft ? boxX + boxW : boxX;
      return `
        <g>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${(isLeft ? 204 : 796)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="3.2" opacity="0.9"/>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${(isLeft ? 204 : 796)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="${p.col}" stroke-width="1.35"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.2" fill="${p.col}" stroke="#ffffff" stroke-width="1.6"/>
          <rect x="${boxX.toFixed(1)}" y="${(ly - 12).toFixed(1)}" width="${boxW.toFixed(1)}" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="${p.col}" stroke-width="1.2"/>
          <text x="${(boxX + boxW / 2).toFixed(1)}" y="${(ly + 4.2).toFixed(1)}" text-anchor="middle" fill="${p.col}" font-size="12" font-weight="800">${escHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    const plumbPins = [
      { label: '① 耳屏中心', px: 85.2, py: 14.5, ly: 14.5 },
      { label: '② 肩峰中点', px: 85.2, py: 25.0, ly: 27.0 },
      { label: '③ 股骨大转子', px: 85.2, py: 50.5, ly: 50.5 },
      { label: '④ 膝关节轴略前', px: 85.2, py: 70.0, ly: 70.0 },
      { label: '⑤ 外踝前 2–3cm', px: 85.2, py: 89.0, ly: 88.0 }
    ];
    const plumbSvgPins = plumbPins.map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const ly = (p.ly / 100) * H;
      return `
        <g>
          <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="778" y2="${ly.toFixed(1)}" stroke="#0f766e" stroke-width="1.5"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.8" fill="#06b6d4" stroke="#ffffff" stroke-width="1.8"/>
          <rect x="650" y="${(ly - 12).toFixed(1)}" width="128" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#0f766e" stroke-width="1.2"/>
          <text x="714" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="#0f766e" font-size="11.8" font-weight="800">${p.label}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="netter-skel-gallery">
        <div class="netter-atlas-frame">
          <div class="netter-frame-bar">
            <strong>🦴 全身 206 块骨骼 × 约 639 块骨骼肌双视图图谱（中轴骨 80 ＋ 附肢骨 126）</strong>
            <span>纯白写实解剖彩绘 · 水平引线精准定位</span>
          </div>
          <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
            <image href="./assets/images/west-anatomy-musculoskeletal.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
            ${boneSvgPins}
          </svg>
        </div>

        <div class="netter-skel-two">
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>📏 人体标准侧面重力铅垂线 × 膝/肩大关节图</strong>
              <span>耳屏 → 肩峰 → 大转子 → 膝轴 → 外踝前</span>
            </div>
            <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="${W}" height="${H}" fill="#f7f9fa"/>
              <image href="./assets/images/west-sports-joint-rehab.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
              <text x="200" y="546" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">膝关节半月板与十字韧带</text>
              <text x="545" y="546" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">肩关节肩袖（肩胛下肌）</text>
              ${plumbSvgPins}
            </svg>
          </div>

          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>🧬 脊柱 26 骨生理曲度 × 椎间盘突出 × 后表筋膜链</strong>
              <span>颈7 · 胸12 · 腰5 · 骶尾 · 筋膜力线</span>
            </div>
            <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
              <image href="./assets/images/west-rehab-spine-fascia.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
              <rect x="14" y="52" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#4f46e5"/><text x="69" y="68" text-anchor="middle" fill="#3730a3" font-size="11.8" font-weight="800">颈椎 C1–C7</text>
              <line x1="124" y1="64" x2="178" y2="80" stroke="#4f46e5" stroke-width="1.3"/>
              <rect x="14" y="180" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#0f766e"/><text x="69" y="196" text-anchor="middle" fill="#0f766e" font-size="11.8" font-weight="800">胸椎 T1–T12</text>
              <line x1="124" y1="192" x2="200" y2="210" stroke="#0f766e" stroke-width="1.3"/>
              <rect x="14" y="346" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#d97706"/><text x="69" y="362" text-anchor="middle" fill="#b45309" font-size="11.8" font-weight="800">腰椎 L1–L5</text>
              <line x1="124" y1="358" x2="195" y2="370" stroke="#d97706" stroke-width="1.3"/>
              <rect x="14" y="454" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#7c3aed"/><text x="69" y="470" text-anchor="middle" fill="#6d28d9" font-size="11.8" font-weight="800">骶骨 ＋ 尾骨</text>
              <line x1="124" y1="466" x2="210" y2="466" stroke="#7c3aed" stroke-width="1.3"/>
              <text x="502" y="280" text-anchor="middle" fill="#059669" font-size="12.5" font-weight="800">✅ 正常健康椎间盘</text>
              <text x="502" y="544" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="800">🚨 髓核突出压迫神经根</text>
              <text x="802" y="544" text-anchor="middle" fill="#0284c7" font-size="12.5" font-weight="800">全身后表筋膜力线链</text>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // ===================== 四、流畅循环动画定时器与拖拽绑定 =====================
  let _playTimer = null;
  let _playDir = 1;

  function stopAutoPlay() {
    if (_playTimer) {
      clearInterval(_playTimer);
      _playTimer = null;
    }
  }

  function startAutoPlayLoop(state) {
    stopAutoPlay();
    const sc = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    const step = Math.max(1, Math.round((sc.max - sc.min) / 52));
    _playTimer = setInterval(() => {
      const stage = document.getElementById('simSvgStage');
      if (!stage) { stopAutoPlay(); state.simPlaying = false; return; }
      let cur = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : sc.defaultVal;
      if (sc.id === 'gait_cycle') {
        cur = (cur + 2) % 101;
      } else {
        cur += step * _playDir;
        if (cur >= sc.max) { cur = sc.max; _playDir = -1; }
        else if (cur <= sc.min) { cur = sc.min; _playDir = 1; }
      }
      updateLive(state, cur);
    }, 55);
  }

  function renderSimulatorTab(ctx) {
    const { state } = ctx;
    const sub = state.simSubTab || 'sim';
    const sceneId = state.simSceneId || 'shoulder_abd';
    const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];
    const curVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : scene.defaultVal;
    const res = scene.compute(curVal);
    if (sub === 'sim' && state.simAutoInited !== sceneId && state.simUserPaused !== true) {
      state.simPlaying = true;
      state.simAutoInited = sceneId;
    }
    const isPlaying = !!state.simPlaying;

    return `
      <div class="subblock-nav-bar" style="margin-bottom:16px;">
        <button class="chip ${sub === 'sim' ? 'active' : ''}" data-sim-sub="sim">🎬 写实解剖动态动画 × 实时肌肉充血（8大动作）</button>
        <button class="chip ${sub === 'skeleton' ? 'active' : ''}" data-sim-sub="skeleton">🦴 全身 206 块骨骼 × 639 块肌肉 × 人体三维力线全景</button>
      </div>

      ${sub === 'sim' ? `
        <div class="sim-scene-bar">
          ${SCENES.map((sc) => `
            <button class="sim-scene-pill ${sc.id === scene.id ? 'active' : ''}" data-sim-scene="${escHtml(sc.id)}">
              <span>${sc.icon}</span>
              <strong>${escHtml(sc.short)}</strong>
            </button>
          `).join('')}
        </div>

        <section class="sim-stage-grid">
          <div class="sim-canvas-panel">
            <div class="sim-canvas-head">
              <div>
                <strong>${scene.icon} ${escHtml(scene.name)}</strong>
                <span>${escHtml(scene.dragHint)}</span>
              </div>
              <button id="simPlayToggleBtn" class="btn-primary btn-west" style="padding:6px 14px;font-size:12.5px;" data-sim-play="1">
                ${isPlaying ? '⏸ 暂停动画定格' : '▶ 自动循环播放'}
              </button>
            </div>

            <div class="sim-svg-stage" id="simSvgStage" data-min="${scene.min}" data-max="${scene.max}">
              ${res.svg}
            </div>

            <div class="sim-slider-bar">
              <span class="sim-slider-end">${scene.min}${scene.unit}</span>
              <input id="simAngleSlider" class="sim-range-input" type="range" min="${scene.min}" max="${scene.max}" step="1" value="${curVal}" />
              <span class="sim-slider-end">${scene.max}${scene.unit}</span>
              <strong class="sim-val-badge" id="simValBadge">${curVal}${scene.unit}</strong>
            </div>

            <div class="sim-legend-row">
              <span><i style="background:#ef4444"></i> 主动收缩充血肌（点标签直达详解）</span>
              <span><i style="background:#f59e0b"></i> 协同稳定核心肌</span>
              <span><i style="background:#0ea5e9"></i> 离心 / 被拉长拮抗肌</span>
            </div>
          </div>

          <div class="sim-info-panel" id="simInfoPanel">
            ${renderSimInfoInner(res)}
          </div>
        </section>
      ` : `
        ${renderSkeleton206VisualHtml()}

        <section class="meridian-article-card" style="margin-bottom:18px;">
          <h2 style="margin:0 0 6px;font-size:20px;color:var(--accent);">🦴 成人全身共有 206 块骨骼 ＋ 约 639 块骨骼肌（为何康复聚焦 60 块核心肌？）</h2>
          <p style="margin:0 0 14px;font-size:13.6px;color:var(--text-muted);line-height:1.7;">
            正常成年人全身拥有 <strong>206 块骨骼</strong>（搭建刚性杠杆与保护腔）与 <strong>约 639 块骨骼肌</strong>（约占体重 35%–45%，连同深层微小手足耳鼻表情肌）。临床运动康复提炼出决定 95% 体态、关节稳定与常见痛症的 <strong>60 组核心功能大肌群</strong> 作为实战主线（每一块均已在“60 肌图解”配齐灰雕局部透彩特写与水平引线标注）！
          </p>

          <div class="rmc-info-grid" style="margin-bottom:16px;">
            ${SKELETON_206.groups.map((g) => `
              <div class="rmc-info-box" style="border-top:3.5px solid ${g.color};">
                <strong style="font-size:15px;">🦴 ${escHtml(g.part)}</strong>
                ${g.items.map((it) => `<div style="margin-top:6px;">• <b>${escHtml(it.name)}：</b>${escHtml(it.detail)}</div>`).join('')}
              </div>
            `).join('')}
          </div>

          <div class="sec-subblock-title">💪 全身约 639 块骨骼肌分区分布（与本站 60 块临床核心肌映射）</div>
          <div class="rmc-info-grid">
            ${SKELETON_206.muscleBreakdown.map((mb) => `
              <div class="rmc-info-box">
                <strong>${escHtml(mb.area)} · <span style="color:#dc2626;">${escHtml(mb.total)}</span></strong>
                <div>${escHtml(mb.note)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="meridian-article-card">
          <h2 style="margin:0 0 8px;font-size:19.5px;color:var(--accent);">📏 人体标准生物力学三重力线自测标准（头到脚一眼查偏歪）</h2>
          <div class="table-scroll">
            <table class="med-table">
              <thead>
                <tr>
                  <th style="width:18%">力线维度</th>
                  <th style="width:34%">理想骨性坐标对位标准</th>
                  <th style="width:24%">常见偏歪后果</th>
                  <th style="width:24%">对应康复切入</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. 侧面重力铅垂线</strong></td>
                  <td>耳屏中心 → 肩峰中点 → 胸腰重心轴 → <strong>股骨大转子</strong> → 膝轴略前 → <strong>外踝前 2–3 cm</strong></td>
                  <td>耳前移 = 上交叉富贵包；腰塌盆翻 = 下交叉腰痛；膝后顶 = 膝过伸</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-sim-jump="neck_phone">看低头动画 →</button></td>
                </tr>
                <tr>
                  <td><strong>2. 正/背面水平对称线</strong></td>
                  <td>双耳垂、双肩峰、双肩胛下角、双髂嵴、双髌骨水平齐平；髌骨朝正前；跟腱笔直无内塌</td>
                  <td>高低肩、功能长短腿、动态膝内扣（X 腿）、扁平足外翻</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-rehab-tab="muscles">查 60 肌解剖定位 →</button></td>
                </tr>
                <tr>
                  <td><strong>3. 关节逐层交替力链</strong></td>
                  <td>足底(稳)→踝(活)→膝(稳)→髋(活)→腰(稳)→胸椎(活)→肩胛(稳)→盂肱(活)→下颈(稳)→上颈(活)</td>
                  <td>胸椎僵硬毁颈肩；髋僵硬毁腰膝；踝背屈卡死毁足弓与髌骨</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-rehab-tab="exercises">练 40 招针对动作 →</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      `}
    `;
  }

  function renderSimInfoInner(res) {
    return `
      <div class="sim-metrics-grid">
        ${(res.metrics || []).map((mt) => `
          <div class="sim-metric-box tone-${mt.tone || 'info'}">
            <span>${escHtml(mt.label)}</span>
            <strong>${escHtml(mt.value)}</strong>
          </div>
        `).join('')}
      </div>

      <div class="sim-phase-box">
        <strong>📌 当前动作生物力学解读：</strong>${escHtml(res.phase)}
      </div>

      <div class="sim-muscle-groups">
        <div class="sim-mg-card mg-prime">
          <div class="sim-mg-head">🔴 主动收缩充血肌（点肌名看高清解剖详情）</div>
          <div class="sim-mg-chips">
            ${(res.prime || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
        <div class="sim-mg-card mg-stab">
          <div class="sim-mg-head">🟡 协同稳定核心肌</div>
          <div class="sim-mg-chips">
            ${(res.stabilizers || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
        <div class="sim-mg-card mg-stretch">
          <div class="sim-mg-head">🔵 离心控制 / 被拉长拮抗肌</div>
          <div class="sim-mg-chips">
            ${(res.stretched || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="pearl-box" style="margin-top:10px;padding:10px 12px;font-size:12.8px;">
        <strong>💡 临床防伤要点：</strong>${String(res.biomechTip || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}
      </div>
    `;
  }

  function updateLive(state, nextVal) {
    const scene = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    const v = Math.round(clamp(Number(nextVal), scene.min, scene.max));
    state.simVal = v;
    const res = scene.compute(v);
    const stage = document.getElementById('simSvgStage');
    const info = document.getElementById('simInfoPanel');
    const slider = document.getElementById('simAngleSlider');
    const badge = document.getElementById('simValBadge');
    if (stage) stage.innerHTML = res.svg;
    if (info) info.innerHTML = renderSimInfoInner(res);
    if (slider && Number(slider.value) !== v) slider.value = v;
    if (badge) badge.textContent = `${v}${scene.unit}`;
  }

  function syncPlayBtnUi(playing) {
    const btn = document.getElementById('simPlayToggleBtn');
    if (btn) btn.textContent = playing ? '⏸ 暂停动画定格' : '▶ 自动循环播放';
  }

  function bindInteractiveEvents(state) {
    const slider = document.getElementById('simAngleSlider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        stopAutoPlay();
        state.simPlaying = false;
        state.simUserPaused = true;
        syncPlayBtnUi(false);
        updateLive(state, e.target.value);
      });
    }
    const stage = document.getElementById('simSvgStage');
    if (stage) {
      let dragging = false;
      let startX = 0, startY = 0, startVal = 0;
      const getScene = () => SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];

      stage.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-sim-jump-muscle]')) return;
        dragging = true;
        stopAutoPlay();
        state.simPlaying = false;
        state.simUserPaused = true;
        syncPlayBtnUi(false);
        const sc = getScene();
        startX = e.clientX;
        startY = e.clientY;
        startVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : sc.defaultVal;
        if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        stage.classList.add('is-dragging');
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const sc = getScene();
        const svgEl = stage.querySelector('svg[data-sim-drag]');
        const axis = (svgEl && svgEl.dataset.simDrag) || 'y';
        const span = sc.max - sc.min;
        const deltaPx = axis === 'x' ? (e.clientX - startX) : (startY - e.clientY);
        const sign = (sc.id === 'squat_chain' || sc.id === 'hip_hinge') ? -1 : 1;
        const next = startVal + ((deltaPx * sign) / 160) * span;
        updateLive(state, next);
      });
      const onUp = () => {
        dragging = false;
        stage.classList.remove('is-dragging');
      };
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);

      if (state.simPlaying && !_playTimer) {
        startAutoPlayLoop(state);
      }
    }
  }

  function toggleAutoPlay(state, onStopRender) {
    if (_playTimer || state.simPlaying) {
      stopAutoPlay();
      state.simPlaying = false;
      state.simUserPaused = true;
      if (onStopRender) onStopRender();
      return;
    }
    state.simPlaying = true;
    state.simUserPaused = false;
    if (onStopRender) onStopRender();
    startAutoPlayLoop(state);
  }

  window.BIOMECH_SIM = {
    SCENES,
    SKELETON_206,
    renderSimulatorTab,
    bindInteractiveEvents,
    toggleAutoPlay,
    stopAutoPlay,
    updateLive
  };
})();
