// 岐黄 · 协和 医学全科图文典藏 — 🕹️ Netter 写实解剖底图 × 实时肌肉分色高亮与力学交互实验室（v3.20）
// 全面淘汰简笔火柴人：基于 9 幅 Netter 级写实解剖彩图 ＋ 医疗级电子量角器 ＋ 水平中文引线实时分色高亮（红=主动发力 / 琥珀=协同稳定 / 蓝=离心拉长）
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

  // ===================== 公共高颜值渲染积木：真实 Netter 底图 ＋ 实时分色肌肉高亮引线 ＋ 医疗级电子量角器 =====================
  // pins: [{ id, label, valText, px, py, lx, ly, role: 'prime'|'stab'|'stretch', intensity: 0..1, rx, ry, rot }]
  function renderNetterSimSvg(cfg) {
    const { imgSrc, pins = [], hudTitle, hudSub, hudAlert, goniometer, extraSvg = '', dragAxis = 'x' } = cfg;

    const ROLE_COL = {
      prime: { fill: '#ef4444', stroke: '#dc2626', bg: 'rgba(254,242,242,0.95)', txt: '#991b1b', dot: '#dc2626' },
      stab: { fill: '#f59e0b', stroke: '#d97706', bg: 'rgba(255,251,235,0.95)', txt: '#92400e', dot: '#d97706' },
      stretch: { fill: '#38bdf8', stroke: '#0284c7', bg: 'rgba(240,249,255,0.95)', txt: '#075985', dot: '#0284c7' }
    };

    const defs = pins.map((p, idx) => {
      const c = (ROLE_COL[p.role] || ROLE_COL.prime).fill;
      const op = (0.18 + clamp(p.intensity ?? 0.7, 0.1, 1) * 0.42).toFixed(2);
      return `
        <radialGradient id="sgl_${idx}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${c}" stop-opacity="${op}"/>
          <stop offset="65%" stop-color="${c}" stop-opacity="${(Number(op) * 0.36).toFixed(2)}"/>
          <stop offset="100%" stop-color="${c}" stop-opacity="0"/>
        </radialGradient>
      `;
    }).join('');

    const pinMarkup = pins.map((p, idx) => {
      const rc = ROLE_COL[p.role] || ROLE_COL.prime;
      const inten = clamp(p.intensity ?? 0.75, 0.15, 1);
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const rx = (p.rx || 36) * (0.78 + inten * 0.44);
      const ry = (p.ry || 46) * (0.78 + inten * 0.44);
      const rot = p.rot || 0;
      const ly = (p.ly / 100) * H;
      const fullTxt = p.valText ? `${p.label} · ${p.valText}` : p.label;
      const boxW = Math.min(220, Math.max(94, fullTxt.length * 11.4 + 22));
      const boxH = 26;
      const targetLx = (p.lx / 100) * W;
      const goLeft = targetLx < tx;
      const boxX = goLeft ? Math.max(10, targetLx - boxW) : Math.min(W - boxW - 10, targetLx);
      const lineEndX = goLeft ? boxX + boxW : boxX;
      const midX = tx + (lineEndX - tx) * 0.46;

      return `
        <g class="netter-sim-pin" data-sim-jump-muscle="${escHtml(p.id || '')}" role="button" tabindex="0">
          <!-- 半透明分色肌肉发力热区（对标参考图 3 柔和着色，不盖掉底层肌纤维！） -->
          <g transform="translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) rotate(${rot})">
            <ellipse cx="0" cy="0" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#sgl_${idx})"/>
            <ellipse cx="0" cy="0" rx="${(rx * 0.56).toFixed(1)}" ry="${(ry * 0.56).toFixed(1)}" fill="none" stroke="${rc.stroke}" stroke-width="${(1.1 + inten * 1.4).toFixed(1)}" stroke-dasharray="${p.role === 'stretch' ? '5 3' : ''}" opacity="${(0.45 + inten * 0.5).toFixed(2)}"/>
          </g>
          <!-- 白色描边 + 彩色利落水平细引线（对标图 1/3） -->
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${midX.toFixed(1)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="3.6" opacity="0.9"/>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${midX.toFixed(1)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="${rc.stroke}" stroke-width="${(1.4 + inten * 1.0).toFixed(1)}"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(4.2 + inten * 2.2).toFixed(1)}" fill="${rc.dot}" stroke="#ffffff" stroke-width="2"/>
          <!-- 清晰中文标签胶囊 -->
          <rect x="${boxX.toFixed(1)}" y="${(ly - boxH / 2).toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" rx="13" fill="${rc.bg}" stroke="${rc.stroke}" stroke-width="${(1.1 + inten * 0.7).toFixed(1)}"/>
          <circle cx="${(boxX + 11).toFixed(1)}" cy="${ly.toFixed(1)}" r="3.8" fill="${rc.dot}"/>
          <text x="${(boxX + 19).toFixed(1)}" y="${(ly + 4.2).toFixed(1)}" fill="${rc.txt}" font-size="12" font-weight="800">${escHtml(fullTxt)}</text>
        </g>
      `;
    }).join('');

    // 医疗级半透明电子关节量角器仪表盘（Goniometer，替代丑陋火柴棍，精确动态旋转呈现当前关节角度！）
    let dialHtml = '';
    if (goniometer) {
      const { cx = 900, cy = 472, r = 56, angleDeg = 0, minDeg = 0, maxDeg = 180, displayVal = '', subLabel = '', warn = false } = goniometer;
      const pct = clamp((angleDeg - minDeg) / Math.max(1, maxDeg - minDeg), 0, 1);
      const startA = -210;
      const endA = 30;
      const curA = startA + pct * (endA - startA);
      const arcPt = (aDeg, rad) => [cx + Math.cos(deg2rad(aDeg)) * rad, cy + Math.sin(deg2rad(aDeg)) * rad];
      const [sx, sy] = arcPt(startA, r - 9);
      const [ex, ey] = arcPt(endA, r - 9);
      const [px, py] = arcPt(curA, r - 9);
      const [nx, ny] = arcPt(curA, r - 18);
      const largeArc = (curA - startA) > 180 ? 1 : 0;
      const col = warn ? '#dc2626' : '#0f766e';

      dialHtml = `
        <g class="sim-goniometer">
          <circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="rgba(255,255,255,0.92)" stroke="${warn ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.8"/>
          <path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r - 9} ${r - 9} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
          ${pct > 0.01 ? `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r - 9} ${r - 9} 0 ${largeArc} 1 ${px.toFixed(1)} ${py.toFixed(1)}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>` : ''}
          <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="${col}"/>
          <text x="${cx}" y="${cy + 20}" text-anchor="middle" fill="${col}" font-size="16" font-weight="900">${escHtml(displayVal)}</text>
          <text x="${cx}" y="${cy + 34}" text-anchor="middle" fill="#475569" font-size="10.2" font-weight="700">${escHtml(subLabel)}</text>
        </g>
      `;
    }

    return `
      <svg class="sim-svg netter-sim-svg" viewBox="0 0 ${W} ${H}" data-sim-drag="${dragAxis}" xmlns="http://www.w3.org/2000/svg">
        <defs>${defs}</defs>
        <rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="#fcfbf7"/>
        <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
        ${extraSvg}
        ${pinMarkup}
        ${dialHtml}
        <!-- 顶部左上方清爽数据标牌（随副标题字数自适应宽度，绝不超框） -->
        <rect x="14" y="12" width="${Math.min(540, Math.max(332, Math.max((hudTitle || '').length * 16.5, (hudSub || '').length * 12.2, (hudAlert || '').length * 12.2) + 34)).toFixed(0)}" height="${hudAlert ? 74 : 52}" rx="12" fill="rgba(255,255,255,0.93)" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="26" y="34" fill="#0f172a" font-size="16" font-weight="900">${escHtml(hudTitle)}</text>
        <text x="26" y="53" fill="#475569" font-size="11.8" font-weight="700">${escHtml(hudSub)}</text>
        ${hudAlert ? `<text x="26" y="74" fill="#dc2626" font-size="11.6" font-weight="800">${escHtml(hudAlert)}</text>` : ''}
      </svg>
    `;
  }

  // ===================== 一、206 块全身骨骼 × 639 块全身骨骼肌权威解剖构成总览 =====================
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

  // ===================== 二、8 大全身经典动作（Netter 写实彩图实时肌肉高亮版）=====================
  const SCENES = [
    {
      id: 'shoulder_abd',
      icon: '🙋',
      name: '抬臂上举（肩肱 2:1 节律）',
      short: '抬臂上举',
      min: 0,
      max: 180,
      defaultVal: 115,
      unit: '°',
      dragHint: '拖动下方滑块或左右拖拽解剖图，观察 0°→180° 抬臂时肩袖、三角肌、前锯肌与背阔/胸肌实时联动高亮！',
      compute(val) {
        const a = clamp(val, 0, 180);
        const scapRot = a <= 30 ? a * 0.1 : Math.min(60, 3 + (a - 30) * 0.38);
        const ghAngle = a - scapRot;
        const inPainArc = a >= 60 && a <= 120;
        const supraLoad = Math.round(a <= 45 ? 95 : Math.max(45, 95 - (a - 45) * 0.35));
        const deltLoad = Math.round(clamp(a * 1.05, 15, 100));
        const serrLoad = Math.round(a < 30 ? 20 : clamp(20 + (a - 30) * 0.65, 20, 100));
        const stretchLoad = Math.round(clamp((a / 180) * 100, 5, 100));

        const phase = a < 20
          ? '启动期（0°–20°）：冈上肌率先启动外展，并将肱骨头向内下拉稳定在肩盂中心'
          : (a <= 90
            ? '中段主力期（20°–90°）：三角肌中束爆发主力，肩袖下压防撞击，肩胛开始上回旋'
            : (a <= 140
              ? '高举疼痛弧过渡（90°–140°）：前锯肌 ＋ 上/下斜方肌形成黄金力偶驱动肩胛骨大幅上旋'
              : '完全过顶终末期（140°–180°）：需胸椎微伸展配合，背阔肌与胸大肌被拉至最长！'));

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-shoulder-back.jpg',
          hudTitle: `抬臂外展：${a}°`,
          hudSub: `盂肱关节 ${Math.round(ghAngle)}° ＋ 肩胛骨上旋 ${Math.round(scapRot)}°`,
          hudAlert: inPainArc ? '⚠ 当前处于 60°–120° 肩峰下撞击敏感弧！' : '',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: 0, maxDeg: 180, displayVal: `${a}°`, subLabel: `肩胛+${Math.round(scapRot)}°`, warn: inPainArc },
          pins: [
            { id: 'deltoid', label: '三角肌中束', valText: `${deltLoad}%`, px: 42.5, py: 42.0, lx: 49, ly: 24, role: 'prime', intensity: deltLoad / 100, rx: 38, ry: 50, rot: 12 },
            { id: 'supraspinatus', label: '冈上肌启动', valText: `${supraLoad}%`, px: 83.2, py: 38.5, lx: 80, ly: 16, role: 'prime', intensity: supraLoad / 100, rx: 36, ry: 20, rot: -10 },
            { id: 'serratus-anterior', label: '前锯肌上旋', valText: `${serrLoad}%`, px: 37.5, py: 67.5, lx: 48, ly: 76, role: 'prime', intensity: serrLoad / 100, rx: 28, ry: 44, rot: 22 },
            { id: 'upper-trapezius', label: '上斜方肌力偶', valText: `${serrLoad}%`, px: 68.5, py: 30.0, lx: 52, ly: 16, role: 'stab', intensity: serrLoad / 100, rx: 34, ry: 24, rot: -20 },
            { id: 'infraspinatus', label: '冈下肌下压稳定', valText: '护肩袖', px: 84.5, py: 48.0, lx: 81, ly: 32, role: 'stab', intensity: 0.72, rx: 40, ry: 30, rot: -14 },
            { id: 'pectoralis-minor', label: '胸小肌被拉长', valText: `${stretchLoad}%`, px: 16.5, py: 48.0, lx: 12, ly: 48, role: 'stretch', intensity: stretchLoad / 100, rx: 30, ry: 44, rot: 22 },
            { id: 'pectoralis-major', label: '胸大肌拉伸', valText: `${stretchLoad}%`, px: 34.5, py: 47.0, lx: 48, ly: 56, role: 'stretch', intensity: stretchLoad / 100, rx: 50, ry: 44, rot: -6 },
            { id: 'latissimus-dorsi', label: '背阔肌拉伸', valText: `${stretchLoad}%`, px: 64.5, py: 70.0, lx: 50, ly: 86, role: 'stretch', intensity: stretchLoad / 100, rx: 44, ry: 54, rot: -18 }
          ]
        });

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

    {
      id: 'neck_phone',
      icon: '📱',
      name: '低头刷手机（颈椎 5→27kg 负重）',
      short: '低头颈椎',
      min: 0,
      max: 60,
      defaultVal: 45,
      unit: '°',
      dragHint: '拖动滑块看头颅从 0° 中立低头至 60° 时，真实头颈肌群如何陷入 27.2 kg 过载拉扯！',
      compute(val) {
        const a = clamp(val, 0, 60);
        const loadKg = (5 + a * 0.37).toFixed(1);
        const danger = a >= 30;
        const strainPct = Math.round((a / 60) * 100);
        const inten = clamp(0.2 + (a / 60) * 0.8, 0.2, 1);

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-head-neck.jpg',
          hudTitle: `低头角度：${a}° · 颈椎负重 ${loadKg} kg`,
          hudSub: a < 15 ? '✅ 理想耳肩铅垂力线，颈后肌群最省力' : `头颅力臂前移约 +${Math.round(a * 0.18)} cm · 颈后肌过劳度 ${strainPct}%`,
          hudAlert: danger ? '🚨 相当于脖子上持续挂 4–5 颗保龄球，易生富贵包！' : '',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: 0, maxDeg: 60, displayVal: `${loadKg}kg`, subLabel: `低头 ${a}°`, warn: danger },
          pins: [
            { id: 'suboccipitals', label: '枕下肌群代偿仰头', valText: `${strainPct}%`, px: 75.5, py: 36.0, lx: 79, ly: 16, role: 'prime', intensity: inten, rx: 32, ry: 22, rot: -16 },
            { id: 'levator-scapulae', label: '肩胛提肌离心过劳', valText: `${strainPct}%`, px: 78.6, py: 51.5, lx: 80, ly: 42, role: 'prime', intensity: inten, rx: 22, ry: 52, rot: -12 },
            { id: 'splenius', label: '头夹肌死拉防掉头', valText: `${loadKg}kg`, px: 69.5, py: 44.5, lx: 50, ly: 34, role: 'prime', intensity: inten, rx: 26, ry: 44, rot: -16 },
            { id: 'upper-trapezius', label: '上斜方肌僵硬酸紧', valText: `${strainPct}%`, px: 64.5, py: 61.0, lx: 49, ly: 66, role: 'prime', intensity: inten, rx: 40, ry: 34, rot: -24 },
            { id: 'deep-neck-flexors', label: '深层颈屈肌失活休眠', valText: a > 20 ? '需唤醒' : '托举稳', px: 31.8, py: 65.5, lx: 47, ly: 82, role: 'stab', intensity: a > 20 ? 0.85 : 0.45, rx: 20, ry: 44, rot: 8 },
            { id: 'scm', label: '胸锁乳突肌前侧短缩', valText: '探颈主凶', px: 26.0, py: 61.0, lx: 12, ly: 62, role: 'stretch', intensity: inten, rx: 24, ry: 60, rot: -24 },
            { id: 'scalenes', label: '斜角肌卡压臂丛风险', valText: '防手麻', px: 22.5, py: 67.5, lx: 12, ly: 82, role: 'stretch', intensity: inten * 0.85, rx: 22, ry: 42, rot: -14 }
          ]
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

    {
      id: 'squat_chain',
      icon: '🦵',
      name: '深蹲下肢动力链（股四头 × 臀肌）',
      short: '深蹲力链',
      min: 0,
      max: 110,
      defaultVal: 75,
      unit: '°',
      dragHint: '拖动屈膝深度（0°→110°），在真实下肢解剖图上观察股四头肌、VMO、臀大肌与臀中肌如何协同发力！',
      compute(val) {
        const depth = clamp(val, 0, 110);
        const t = depth / 110;
        const quadLoad = Math.round(15 + t * 85);
        const gluteLoad = Math.round(10 + Math.pow(t, 1.15) * 90);
        const ankleDorsi = Math.round(t * 26);

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-hip-thigh.jpg',
          hudTitle: `深蹲屈膝深度：${depth}°`,
          hudSub: `股四头肌 ${quadLoad}% · 臀大肌 ${gluteLoad}% · 需踝背屈 ${ankleDorsi}°`,
          hudAlert: ankleDorsi > 20 ? '💡 深度需 ≥20° 踝背屈，脚踝卡死会导致腰椎代偿圆背！' : '',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: depth, minDeg: 0, maxDeg: 110, displayVal: `${depth}°`, subLabel: `臀募集 ${gluteLoad}%`, warn: false },
          pins: [
            { id: 'rectus-femoris', label: '股四头肌控降伸膝', valText: `${quadLoad}%`, px: 15.5, py: 56.0, lx: 11, ly: 52, role: 'prime', intensity: quadLoad / 100, rx: 32, ry: 76, rot: 4 },
            { id: 'vastus-medialis-obliquus', label: '股内侧斜肌 VMO', valText: '稳髌骨', px: 20.5, py: 71.0, lx: 46, ly: 76, role: 'prime', intensity: quadLoad / 100, rx: 24, ry: 34, rot: 14 },
            { id: 'gluteus-maximus', label: '臀大肌伸髋引擎', valText: `${gluteLoad}%`, px: 66.5, py: 31.0, lx: 50, ly: 32, role: 'prime', intensity: gluteLoad / 100, rx: 56, ry: 54, rot: -12 },
            { id: 'gluteus-medius', label: '臀中肌防膝内扣', valText: '外旋锁膝', px: 84.0, py: 17.5, lx: 80, ly: 16, role: 'stab', intensity: 0.45 + t * 0.55, rx: 38, ry: 28, rot: -8 },
            { id: 'hip-adductors', label: '内收肌协同伸髋', valText: `${Math.round(25 + t * 65)}%`, px: 21.5, py: 47.0, lx: 46, ly: 48, role: 'stab', intensity: 0.35 + t * 0.5, rx: 28, ry: 56, rot: -12 },
            { id: 'biceps-femoris', label: '腘绳肌协同拉长', valText: '后链稳膝', px: 62.5, py: 58.0, lx: 50, ly: 66, role: 'stretch', intensity: 0.3 + t * 0.65, rx: 26, ry: 68, rot: 6 }
          ]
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

    {
      id: 'hip_hinge',
      icon: '🙇',
      name: '弯腰护脊（髋铰链 vs 弓腰腰压）',
      short: '弯腰护脊',
      min: 0,
      max: 85,
      defaultVal: 55,
      unit: '°',
      dragHint: '拖动躯干前倾角度（0°→85°），观察直背髋铰链如何用竖脊肌、多裂肌、腹横肌与臀大肌守住 L4/L5 椎间盘！',
      compute(val) {
        const a = clamp(val, 0, 85);
        const t = a / 85;
        const discGood = Math.round(100 + t * 55);
        const discBad = Math.round(100 + t * 165);
        const hamStretch = Math.round(15 + t * 85);

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-core-spine.jpg',
          hudTitle: `髋铰链前倾：${a}°`,
          hudSub: `✅ 直背髋铰链腰压 ${discGood}%  vs  ❌ 若直腿弓腰飙至 ${discBad}%`,
          hudAlert: t > 0.55 ? '🛡 核心铁律：向后推臀＋重物贴大腿，腰椎仅做中立等长承托！' : '',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: 0, maxDeg: 85, displayVal: `${discGood}%`, subLabel: `对比弓腰${discBad}%`, warn: t > 0.7 },
          pins: [
            { id: 'erector-spinae', label: '竖脊肌等长抗圆背', valText: `${Math.round(30 + t * 70)}%`, px: 79.8, py: 31.5, lx: 80, ly: 20, role: 'prime', intensity: 0.3 + t * 0.7, rx: 28, ry: 76, rot: -4 },
            { id: 'lumbar-multifidus', label: '腰部多裂肌锁椎体', valText: '节段护盘', px: 76.0, py: 50.0, lx: 80, ly: 42, role: 'prime', intensity: 0.35 + t * 0.65, rx: 24, ry: 58, rot: 0 },
            { id: 'gluteus-maximus', label: '臀大肌伸髋主力', valText: `${Math.round(20 + t * 80)}%`, px: 64.5, py: 72.0, lx: 50, ly: 76, role: 'prime', intensity: 0.25 + t * 0.75, rx: 56, ry: 58, rot: -12 },
            { id: 'transversus-abdominis', label: '腹横肌 360° 腹内压', valText: '天然护腰', px: 36.5, py: 44.0, lx: 46, ly: 42, role: 'stab', intensity: 0.4 + t * 0.55, rx: 38, ry: 46, rot: 0 },
            { id: 'diaphragm', label: '膈肌吸气增稳核心', valText: '圆柱盖顶', px: 30.5, py: 29.0, lx: 45, ly: 22, role: 'stab', intensity: 0.55, rx: 42, ry: 26, rot: 12 },
            { id: 'quadratus-lumborum', label: '腰方肌双侧均衡', valText: '防单侧闪腰', px: 82.5, py: 47.5, lx: 81, ly: 64, role: 'stretch', intensity: 0.3 + t * 0.5, rx: 28, ry: 44, rot: -8 }
          ]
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

    {
      id: 'gait_cycle',
      icon: '🚶',
      name: '正常步态周期（全身肌肉接力）',
      short: '动态步态',
      min: 0,
      max: 100,
      defaultVal: 18,
      unit: '%',
      dragHint: '拖动 0%→100% 步态周期（或点自动演示），在全身写实解剖图上实时看走每一步哪几块肌肉接力亮起！',
      compute(val) {
        const p = clamp(val, 0, 100);
        const rad = (p / 100) * Math.PI * 2;
        const rHip = Math.round(Math.sin(rad + 0.9) * 26);
        const rKnee = Math.round(Math.max(0, -Math.cos(rad - 0.5) * 52 + 12));

        let phaseName = '', phaseDesc = '', activePrime = [], activeStab = [], activeStretch = [], pins = [];
        if (p < 12) {
          phaseName = '① 初次触地 & 承重反应（0–12%）';
          phaseDesc = '右脚跟刚落地刹那：胫骨前肌离心防拍脚，股四头肌微屈缓震，臀中肌强力启动锁骨盆！';
          activePrime = [{ id: 'tibialis-anterior', name: '胫骨前肌（离心防拍脚）' }, { id: 'rectus-femoris', name: '股四头肌（微屈吸震）' }];
          activeStab = [{ id: 'gluteus-medius', name: '臀中肌（锁住对侧骨盆不下坠）' }, { id: 'gluteus-maximus', name: '臀大肌（防躯干前冲）' }];
          activeStretch = [{ id: 'gastrocnemius', name: '小腿三头肌（准备承重拉长）' }];
          pins = [
            { id: 'tibialis-anterior', label: '胫骨前肌离心防拍脚', valText: '峰值', px: 29.3, py: 78.5, lx: 18, ly: 78, role: 'prime', intensity: 1, rx: 18, ry: 44 },
            { id: 'rectus-femoris', label: '股四头肌微屈吸震', valText: '主动', px: 29.6, py: 58.0, lx: 18, ly: 58, role: 'prime', intensity: 0.9, rx: 22, ry: 52 },
            { id: 'gluteus-maximus', label: '臀大/中肌锁骨盆', valText: '稳定', px: 64.5, py: 50.0, lx: 80, ly: 48, role: 'stab', intensity: 0.85, rx: 32, ry: 34 },
            { id: 'gastrocnemius', label: '小腿三头肌预拉长', valText: '缓冲', px: 63.8, py: 76.5, lx: 80, ly: 74, role: 'stretch', intensity: 0.65, rx: 22, ry: 40 }
          ];
        } else if (p < 35) {
          phaseName = '② 支撑中期（12–35%）';
          phaseDesc = '单腿承重黄金期：臀中肌达全周期发力峰值稳住骨盆，比目鱼肌控制胫骨前移速度！';
          activePrime = [{ id: 'gluteus-medius', name: '臀中肌（单腿稳盆总司令）' }, { id: 'soleus', name: '比目鱼肌（控胫骨前倾）' }];
          activeStab = [{ id: 'tibialis-posterior', name: '胫骨后肌（托稳足弓不塌）' }, { id: 'transversus-abdominis', name: '腹横肌（躯干中立）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（随伸髋开始拉长）' }];
          pins = [
            { id: 'gluteus-medius', label: '臀中肌单腿稳骨盆', valText: '全周期峰值', px: 64.5, py: 46.5, lx: 80, ly: 42, role: 'prime', intensity: 1, rx: 34, ry: 30 },
            { id: 'soleus', label: '比目鱼肌控胫骨前倾', valText: '主力', px: 63.8, py: 79.0, lx: 80, ly: 74, role: 'prime', intensity: 0.92, rx: 22, ry: 42 },
            { id: 'transversus-abdominis', label: '核心腹壁稳定躯干', valText: '中立', px: 31.8, py: 36.2, lx: 18, ly: 38, role: 'stab', intensity: 0.75, rx: 24, ry: 36 },
            { id: 'iliopsoas', label: '髂腰肌随伸髋拉长', valText: '蓄能', px: 31.2, py: 49.0, lx: 18, ly: 56, role: 'stretch', intensity: 0.7, rx: 22, ry: 32 }
          ];
        } else if (p < 62) {
          phaseName = '③ 支撑末期 & 蹬离推进（35–62%）';
          phaseDesc = '脚跟离地蹬地加速：腓肠肌与比目鱼肌爆发推进，足底绞盘机制锁紧足弓，髂腰肌拉满蓄势！';
          activePrime = [{ id: 'gastrocnemius', name: '腓肠肌（爆发蹬离地面）' }, { id: 'soleus', name: '比目鱼肌（强力跖屈推进）' }];
          activeStab = [{ id: 'plantar-intrinsics-fascia', name: '足底筋膜（大脚趾背伸锁足弓）' }, { id: 'gluteus-maximus', name: '臀大肌（完成髋伸展）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（伸髋拉满准备弹回）' }];
          pins = [
            { id: 'gastrocnemius', label: '腓肠/比目鱼爆发蹬地', valText: '推进 100%', px: 63.8, py: 76.5, lx: 80, ly: 72, role: 'prime', intensity: 1, rx: 26, ry: 46 },
            { id: 'plantar-intrinsics-fascia', label: '足底绞盘锁紧足弓', valText: '刚性杠杆', px: 64.2, py: 88.5, lx: 80, ly: 86, role: 'stab', intensity: 0.9, rx: 20, ry: 18 },
            { id: 'gluteus-maximus', label: '臀大肌完成终末伸髋', valText: '协同', px: 64.5, py: 50.0, lx: 80, ly: 48, role: 'stab', intensity: 0.78, rx: 32, ry: 34 },
            { id: 'iliopsoas', label: '髂腰肌拉至最长蓄势', valText: '弹性回弹', px: 31.2, py: 49.0, lx: 18, ly: 52, role: 'stretch', intensity: 0.95, rx: 24, ry: 34 }
          ];
        } else if (p < 85) {
          phaseName = '④ 摆动初/中期（62–85%）';
          phaseDesc = '右腿离地向前摆动：髂腰肌屈髋提腿、胫骨前肌背屈勾脚防脚尖扫地拖行！';
          activePrime = [{ id: 'iliopsoas', name: '髂腰肌（核心屈髋提腿）' }, { id: 'tibialis-anterior', name: '胫骨前肌（勾脚尖防垂足拖地）' }];
          activeStab = [{ id: 'rectus-abdominis', name: '腹肌群（锚定骨盆防前倾）' }];
          activeStretch = [{ id: 'gluteus-maximus', name: '臀大肌（摆动前屈拉长）' }];
          pins = [
            { id: 'iliopsoas', label: '髂腰肌主动屈髋提腿', valText: '主力摆腿', px: 31.2, py: 49.0, lx: 18, ly: 50, role: 'prime', intensity: 1, rx: 24, ry: 36 },
            { id: 'tibialis-anterior', label: '胫骨前肌勾脚防拖地', valText: '防垂足', px: 29.3, py: 78.5, lx: 18, ly: 78, role: 'prime', intensity: 0.92, rx: 18, ry: 44 },
            { id: 'rectus-abdominis', label: '腹直肌锚定骨盆', valText: '稳核心', px: 31.8, py: 36.2, lx: 18, ly: 34, role: 'stab', intensity: 0.75, rx: 22, ry: 38 },
            { id: 'gluteus-maximus', label: '臀大肌被动拉长', valText: '放松', px: 64.5, py: 50.0, lx: 80, ly: 50, role: 'stretch', intensity: 0.7, rx: 32, ry: 34 }
          ];
        } else {
          phaseName = '⑤ 摆动末期减速（85–100%）';
          phaseDesc = '脚跟即将再次着地：腘绳肌强力离心刹车减速防膝过伸，股四头肌准备伸膝触地！';
          activePrime = [{ id: 'biceps-femoris', name: '腘绳肌（离心急刹车防拉伤）' }, { id: 'tibialis-anterior', name: '胫骨前肌（保持足跟先落地）' }];
          activeStab = [{ id: 'gluteus-maximus', name: '臀大肌（预激活准备承重）' }];
          activeStretch = [{ id: 'biceps-femoris', name: '腘绳肌（全步态最大拉伸位！）' }];
          pins = [
            { id: 'biceps-femoris', label: '腘绳肌离心急刹车', valText: '高发拉伤点', px: 64.4, py: 62.5, lx: 80, ly: 62, role: 'prime', intensity: 1, rx: 26, ry: 56 },
            { id: 'tibialis-anterior', label: '胫骨前肌准备足跟落地', valText: '勾脚', px: 29.3, py: 78.5, lx: 18, ly: 78, role: 'prime', intensity: 0.85, rx: 18, ry: 44 },
            { id: 'gluteus-maximus', label: '臀大肌预激活承重', valText: '备战', px: 64.5, py: 50.0, lx: 80, ly: 44, role: 'stab', intensity: 0.72, rx: 32, ry: 34 },
            { id: 'rectus-femoris', label: '股四头肌伸膝就位', valText: '迎地', px: 29.6, py: 58.0, lx: 18, ly: 56, role: 'stab', intensity: 0.7, rx: 22, ry: 50 }
          ];
        }

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/west-anatomy-musculoskeletal.jpg',
          hudTitle: `步态进度：${p}%（${p < 62 ? '支撑相 60%' : '摆动相 40%'}）`,
          hudSub: phaseName,
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: p, minDeg: 0, maxDeg: 100, displayVal: `${p}%`, subLabel: p < 62 ? '支撑承重' : '离地摆动', warn: false },
          pins
        });

        return {
          svg,
          phase: `${phaseName}：${phaseDesc}`,
          metrics: [
            { label: '当前周期进度', value: `${p}%`, tone: 'info' },
            { label: '所处大时相', value: p < 62 ? '支撑承重相' : '离地摆动相', tone: p < 62 ? 'ok' : 'warn' },
            { label: '右髋屈伸角', value: `${rHip}°`, tone: 'hot' },
            { label: '右膝屈曲角', value: `${rKnee}°`, tone: 'cool' }
          ],
          prime: activePrime,
          stabilizers: activeStab,
          stretched: activeStretch,
          biomechTip: '走路看病一眼定因：单腿支撑期对侧骨盆下坠 = **臀中肌无力（摆臀步态）**；摆动期脚尖拖地被迫高抬膝 = **胫前肌/腓总神经受损（跨阈垂足步态）**！'
        };
      }
    },

    {
      id: 'elbow_curl',
      icon: '💪',
      name: '屈肘弯举（主动 vs 拮抗交互抑制）',
      short: '屈肘拮抗',
      min: 0,
      max: 135,
      defaultVal: 90,
      unit: '°',
      dragHint: '拖动屈肘角度（0°→135°），对照教科书级前后上臂解剖图，观察肱二头缩短鼓起时肱三头同步拉长！',
      compute(val) {
        const a = clamp(val, 0, 135);
        const t = a / 135;
        const torquePct = Math.round(Math.sin(deg2rad(a)) * 100);
        const isPeak = a >= 75 && a <= 105;

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-arm-forearm.jpg',
          hudTitle: `屈肘角度：${a}° · 阻力力矩 ${torquePct}%`,
          hudSub: isPeak ? '🔥 90° 峰值力矩区：前臂水平，肱二头肌承受 100% 最大机械张力！' : '神经交互抑制：主动肌收缩时，脊髓自动关低拮抗肌张力',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: 0, maxDeg: 135, displayVal: `${torquePct}%`, subLabel: `屈肘 ${a}°`, warn: isPeak },
          pins: [
            { id: 'biceps-brachii', label: '肱二头肌向心缩短', valText: `力矩 ${torquePct}%`, px: 24.0, py: 32.0, lx: 10, ly: 28, role: 'prime', intensity: clamp(0.25 + torquePct / 130, 0.25, 1), rx: 24, ry: 56, rot: 10 },
            { id: 'brachialis-coracobrachialis', label: '肱肌纯屈肘主力', valText: `${Math.round(30 + t * 70)}%`, px: 25.8, py: 41.0, lx: 34, ly: 42, role: 'prime', intensity: 0.3 + t * 0.7, rx: 22, ry: 38, rot: 10 },
            { id: 'brachioradialis', label: '肱桡肌中立位协同', valText: '协同稳定', px: 19.5, py: 52.0, lx: 10, ly: 54, role: 'stab', intensity: 0.5 + t * 0.4, rx: 18, ry: 46, rot: 14 },
            { id: 'wrist-flexors', label: '屈腕肌锁稳手腕', valText: '防折腕', px: 22.2, py: 56.5, lx: 10, ly: 72, role: 'stab', intensity: 0.55, rx: 20, ry: 48, rot: 16 },
            { id: 'triceps-brachii', label: '肱三头肌拮抗拉长', valText: `交互抑制 ${Math.round(t * 100)}%`, px: 48.6, py: 31.0, lx: 58, ly: 30, role: 'stretch', intensity: 0.25 + t * 0.75, rx: 26, ry: 60, rot: -4 }
          ]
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

    {
      id: 'trunk_rot',
      icon: '🔄',
      name: '躯干旋转（解剖列车螺旋链）',
      short: '螺旋旋转',
      min: -45,
      max: 45,
      defaultVal: 32,
      unit: '°',
      dragHint: '左右拖动旋转角（-45° 左转 ↔ +45° 右转），在核心解剖图上直观看到对角腹斜肌如何斜向拉动胸廓！',
      compute(val) {
        const a = clamp(val, -45, 45);
        const absA = Math.abs(a);
        const dirRight = a >= 0;
        const diagPct = Math.round((absA / 45) * 100);
        const inten = clamp(0.2 + (absA / 45) * 0.8, 0.2, 1);

        // 在核心彩图上加绘一条优美的斜向螺旋链引导虚线，展示胸廓对角扭转传递力线
        const spiralLine = dirRight
          ? `<path d="M 152 200 Q 255 275 340 345" fill="none" stroke="#ef4444" stroke-width="${(2.4 + inten * 3).toFixed(1)}" stroke-dasharray="7 4" opacity="0.88"/>`
          : `<path d="M 350 200 Q 255 275 162 345" fill="none" stroke="#ef4444" stroke-width="${(2.4 + inten * 3).toFixed(1)}" stroke-dasharray="7 4" opacity="0.88"/>`;

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-core-spine.jpg',
          hudTitle: a === 0 ? '躯干中立：0°' : (dirRight ? `躯干向右旋转：+${a}°` : `躯干向左旋转：${a}°`),
          hudSub: `螺旋链发力比 ${diagPct}% · 胸椎贡献 ~80% 旋转，腰椎仅宜 ~13°`,
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: -45, maxDeg: 45, displayVal: `${a > 0 ? '+' : ''}${a}°`, subLabel: dirRight ? '右旋螺旋链' : '左旋螺旋链', warn: absA >= 38 },
          extraSvg: spiralLine,
          pins: [
            { id: 'external-oblique', label: `${dirRight ? '左' : '右'}腹外斜肌对角拉旋`, valText: `${diagPct}%`, px: 14.5, py: 44.0, lx: 10, ly: 44, role: 'prime', intensity: inten, rx: 32, ry: 62, rot: 16 },
            { id: 'internal-oblique', label: `${dirRight ? '右' : '左'}腹内斜肌协同`, valText: `${diagPct}%`, px: 16.5, py: 56.5, lx: 10, ly: 66, role: 'prime', intensity: inten * 0.9, rx: 30, ry: 48, rot: -18 },
            { id: 'transversus-abdominis', label: '腹横肌深层束腰抗旋', valText: '护腰椎', px: 36.5, py: 44.0, lx: 47, ly: 42, role: 'stab', intensity: 0.78, rx: 38, ry: 46, rot: 0 },
            { id: 'lumbar-multifidus', label: '多裂肌稳住小关节', valText: '防扭伤', px: 76.0, py: 50.0, lx: 80, ly: 52, role: 'stab', intensity: 0.75, rx: 22, ry: 56, rot: 0 },
            { id: 'quadratus-lumborum', label: '对侧腰方肌离心制动', valText: `${diagPct}%`, px: 82.5, py: 47.5, lx: 80, ly: 28, role: 'stretch', intensity: inten, rx: 28, ry: 44, rot: -8 },
            { id: 'gluteus-maximus', label: '臀大肌经胸腰筋膜传力', valText: '后功能链', px: 64.5, py: 72.0, lx: 50, ly: 76, role: 'prime', intensity: inten * 0.85, rx: 52, ry: 54, rot: -12 }
          ]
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

    {
      id: 'ankle_arch',
      icon: '🦶',
      name: '勾脚踮脚（足弓绞盘 × 距骨凹凸律）',
      short: '足踝足弓',
      min: -20,
      max: 45,
      defaultVal: 28,
      unit: '°',
      dragHint: '拖动脚踝（-20° 勾脚背屈 ↔ +45° 踮脚跖屈），观察小腿前后肌群红蓝瞬间切换与足底绞盘拱起！',
      compute(val) {
        const a = clamp(val, -20, 45);
        const isPlantar = a >= 0;
        const pct = isPlantar ? Math.round((a / 45) * 100) : Math.round((Math.abs(a) / 20) * 100);
        const inten = clamp(0.25 + (pct / 100) * 0.75, 0.25, 1);

        const svg = renderNetterSimSvg({
          imgSrc: './assets/images/rehab-muscles-leg-foot.jpg',
          hudTitle: isPlantar ? `踮脚跖屈：+${a}°` : `勾脚背屈：${a}°`,
          hudSub: isPlantar ? '距骨前滑 · 腓肠/比目鱼/胫后肌收缩拉起足底绞盘' : '距骨后滑（凹凸定律）· 胫骨前肌主动拉起足背，牵伸跟腱',
          goniometer: { cx: 912, cy: 482, r: 54, angleDeg: a, minDeg: -20, maxDeg: 45, displayVal: `${a > 0 ? '+' : ''}${a}°`, subLabel: isPlantar ? '踮脚推进' : '勾脚背屈', warn: false },
          pins: [
            { id: 'tibialis-anterior', label: '胫骨前肌', valText: isPlantar ? '被拉长' : `勾脚 ${pct}%`, px: 18.0, py: 44.0, lx: 32, ly: 36, role: isPlantar ? 'stretch' : 'prime', intensity: inten, rx: 20, ry: 62, rot: 4 },
            { id: 'extensor-digitorum-hallucis-longus', label: '伸趾长肌腱', valText: isPlantar ? '放松' : '协同勾脚', px: 20.5, py: 76.0, lx: 32, ly: 76, role: isPlantar ? 'stretch' : 'prime', intensity: inten * 0.85, rx: 32, ry: 32, rot: 24 },
            { id: 'gastrocnemius', label: '腓肠肌', valText: isPlantar ? `蹬地 ${pct}%` : '拉长牵伸', px: 47.5, py: 38.0, lx: 38, ly: 20, role: isPlantar ? 'prime' : 'stretch', intensity: inten, rx: 28, ry: 58, rot: 4 },
            { id: 'soleus', label: '比目鱼肌与跟腱', valText: isPlantar ? `跖屈 ${pct}%` : '深度牵伸', px: 52.6, py: 47.0, lx: 58, ly: 52, role: isPlantar ? 'prime' : 'stretch', intensity: inten, rx: 24, ry: 54, rot: -4 },
            { id: 'tibialis-posterior', label: '胫骨后肌悬吊足弓', valText: isPlantar ? '拉高足弓' : '协同稳踝', px: 74.5, py: 35.0, lx: 64, ly: 16, role: isPlantar ? 'prime' : 'stab', intensity: inten, rx: 36, ry: 20, rot: 18 },
            { id: 'plantar-intrinsics-fascia', label: '足底筋膜绞盘', valText: isPlantar ? '锁紧拱起' : '温和牵伸', px: 79.0, py: 72.0, lx: 64, ly: 86, role: 'stab', intensity: inten, rx: 62, ry: 28, rot: -4 }
          ]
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
    // 1. 全身 206 骨骼标注图（使用 west-anatomy-musculoskeletal.jpg 右半清晰骨骼侧）
    const bonePins = [
      { label: '颅骨（29块）', px: 34.5, py: 9.0, side: 'L', ly: 9.5, col: '#0284c7' },
      { label: '锁骨与肩带（4块）', px: 38.0, py: 21.5, side: 'L', ly: 21.5, col: '#0f766e' },
      { label: '胸廓：胸骨1+肋骨24', px: 36.2, py: 29.0, side: 'L', ly: 32.5, col: '#0284c7' },
      { label: '上肢自由骨（60块）', px: 40.5, py: 36.5, side: 'L', ly: 43.5, col: '#0f766e' },
      { label: '骨盆髋骨（2块）', px: 37.5, py: 49.0, side: 'L', ly: 55.5, col: '#0f766e' },
      { label: '股骨与髌骨', px: 37.0, py: 61.5, side: 'L', ly: 67.5, col: '#0f766e' },
      { label: '胫腓骨与足骨（56块）', px: 36.2, py: 77.5, side: 'L', ly: 80.5, col: '#0f766e' },
      // 右侧背面脊柱与后链肌肉对照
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

    // 2. 人体侧面标准重力铅垂线（west-sports-joint-rehab.jpg 右侧 5 点精准坐标！）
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

  // ===================== 四、自动播放定时器与画布拖拽绑定 =====================
  let _playTimer = null;
  let _playDir = 1;

  function stopAutoPlay() {
    if (_playTimer) {
      clearInterval(_playTimer);
      _playTimer = null;
    }
  }

  function renderSimulatorTab(ctx) {
    const { state } = ctx;
    const sub = state.simSubTab || 'sim'; // 'sim' | 'skeleton'
    const sceneId = state.simSceneId || 'shoulder_abd';
    const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];
    const curVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : scene.defaultVal;
    const res = scene.compute(curVal);
    const isPlaying = !!state.simPlaying;

    return `
      <div class="subblock-nav-bar" style="margin-bottom:16px;">
        <button class="chip ${sub === 'sim' ? 'active' : ''}" data-sim-sub="sim">🕹️ 可拖动动作 × 肌肉牵动实时模拟（8大动作）</button>
        <button class="chip ${sub === 'skeleton' ? 'active' : ''}" data-sim-sub="skeleton">🦴 全身 206 块骨骼 × 639 块肌肉 × 人体三维力线全景</button>
      </div>

      ${sub === 'sim' ? `
        <!-- 8 大动作快速选择胶囊（4×2 对称网格） -->
        <div class="sim-scene-bar">
          ${SCENES.map((sc) => `
            <button class="sim-scene-pill ${sc.id === scene.id ? 'active' : ''}" data-sim-scene="${escHtml(sc.id)}">
              <span>${sc.icon}</span>
              <strong>${escHtml(sc.short)}</strong>
            </button>
          `).join('')}
        </div>

        <!-- 模拟实验室主体：左 Netter 写实解剖画布实时分色高亮 × 右实时牵动肌肉面板 -->
        <section class="sim-stage-grid">
          <div class="sim-canvas-panel">
            <div class="sim-canvas-head">
              <div>
                <strong>${scene.icon} ${escHtml(scene.name)}</strong>
                <span>${escHtml(scene.dragHint)}</span>
              </div>
              <button class="btn-outline ${isPlaying ? 'active-mark' : ''}" style="padding:5px 12px;font-size:12.5px;" data-sim-play="1">
                ${isPlaying ? '⏸ 暂停演示' : '▶ 自动循环演示'}
              </button>
            </div>

            <div class="sim-svg-stage" id="simSvgStage" data-min="${scene.min}" data-max="${scene.max}">
              ${res.svg}
            </div>

            <!-- 丝滑触控滑块控制栏 -->
            <div class="sim-slider-bar">
              <span class="sim-slider-end">${scene.min}${scene.unit}</span>
              <input id="simAngleSlider" class="sim-range-input" type="range" min="${scene.min}" max="${scene.max}" step="1" value="${curVal}" />
              <span class="sim-slider-end">${scene.max}${scene.unit}</span>
              <strong class="sim-val-badge" id="simValBadge">${curVal}${scene.unit}</strong>
            </div>

            <div class="sim-legend-row">
              <span><i style="background:#ef4444"></i> 🔴 主动收缩发力肌（点标签直达详解）</span>
              <span><i style="background:#f59e0b"></i> 🟡 协同稳定核心肌</span>
              <span><i style="background:#38bdf8"></i> 🔵 离心 / 被拉长拮抗肌</span>
            </div>
          </div>

          <!-- 右侧：实时牵动肌肉反馈面板 -->
          <div class="sim-info-panel" id="simInfoPanel">
            ${renderSimInfoInner(res)}
          </div>
        </section>
      ` : `
        ${renderSkeleton206VisualHtml()}

        <!-- 全身 206 块骨骼 × 639 块骨骼肌文字明细卡片 -->
        <section class="meridian-article-card" style="margin-bottom:18px;">
          <h2 style="margin:0 0 6px;font-size:20px;color:var(--accent);">🦴 成人全身共有 206 块骨骼 ＋ 约 639 块骨骼肌（为何康复聚焦 60 块核心肌？）</h2>
          <p style="margin:0 0 14px;font-size:13.6px;color:var(--text-muted);line-height:1.7;">
            正常成年人全身拥有 <strong>206 块骨骼</strong>（搭建刚性杠杆与保护腔）与 <strong>约 639 块骨骼肌</strong>（约占体重 35%–45%，连同深层微小手足耳鼻表情肌）。临床运动康复提炼出决定 95% 体态、关节稳定与常见痛症的 <strong>60 组核心功能大肌群</strong> 作为实战主线（每一块均已在“60 肌图解”配齐 Netter 真实局剖特写与水平引线标注）！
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

        <!-- 人体三维重力力线 ＋ 关节逐层交替总图 -->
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
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-sim-jump="neck_phone">模拟低头力线 →</button></td>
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
          <div class="sim-mg-head">🔴 主动收缩发力肌（点肌名看高清解剖详情）</div>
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

  // ===================== 五、高频 60fps 丝滑局部 DOM 更新（拖动不闪屏、零卡顿！） =====================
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

  function bindInteractiveEvents(state) {
    const slider = document.getElementById('simAngleSlider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        stopAutoPlay();
        state.simPlaying = false;
        updateLive(state, e.target.value);
      });
    }
    const stage = document.getElementById('simSvgStage');
    if (stage) {
      let dragging = false;
      let moved = false;
      let startX = 0, startVal = 0;
      const getScene = () => SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];

      stage.addEventListener('pointerdown', (e) => {
        // 如果点击的是肌肉引线标签，直接让 click 冒泡跳转肌卡，不拦截
        if (e.target && e.target.closest && e.target.closest('[data-sim-jump-muscle]')) return;
        dragging = true;
        moved = false;
        stopAutoPlay();
        state.simPlaying = false;
        const sc = getScene();
        startX = e.clientX;
        startVal = state.simVal !== undefined ? Number(state.simVal) : sc.defaultVal;
        if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        stage.classList.add('is-dragging');
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const delta = e.clientX - startX;
        if (Math.abs(delta) > 4) moved = true;
        if (!moved) return;
        const sc = getScene();
        const span = sc.max - sc.min;
        const next = startVal + (delta / 220) * span;
        updateLive(state, next);
      });
      const onUp = () => {
        dragging = false;
        stage.classList.remove('is-dragging');
      };
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);
    }
  }

  function toggleAutoPlay(state, onStopRender) {
    if (_playTimer) {
      stopAutoPlay();
      state.simPlaying = false;
      if (onStopRender) onStopRender();
      return;
    }
    const sc = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    state.simPlaying = true;
    if (onStopRender) onStopRender();
    const step = Math.max(1, Math.round((sc.max - sc.min) / 48));
    _playTimer = setInterval(() => {
      const stage = document.getElementById('simSvgStage');
      if (!stage) { stopAutoPlay(); state.simPlaying = false; return; }
      let cur = state.simVal !== undefined ? Number(state.simVal) : sc.defaultVal;
      if (sc.id === 'gait_cycle') {
        cur = (cur + 2) % 101;
      } else {
        cur += step * _playDir;
        if (cur >= sc.max) { cur = sc.max; _playDir = -1; }
        else if (cur <= sc.min) { cur = sc.min; _playDir = 1; }
      }
      updateLive(state, cur);
    }, 65);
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
